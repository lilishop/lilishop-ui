import { ElNotification, ElMessageBox } from "element-plus";
import { useDialogueStore } from "@/stores/dialogue";
class WsSocket {
  /**
   * Websocket 连接
   *
   * @var Websocket
   */
  connect;

  /**
   * 服务器连接地址
   */
  url;

  /**
   * 配置信息
   *
   * @var Object
   */
  config = {
    heartbeat: {
      enabled: false, // 是否发送心跳包
      time: 10000, // 心跳包发送间隔时长
      setInterval: null, // 心跳包计时器
    },
    reconnect: {
      lockReconnect: false,
      setTimeout: null, // 计时器对象
      time: 1000, // 重连间隔时间
      number: 1000, // 重连次数
    },
  };

  /**
   * 自定义绑定消息事件
   *
   * @var Array
   */
  onCallBacks = [];

  /** 当前连接是否已完成首帧 AUTH 握手 */
  authenticated = false;

  /** 首帧 AUTH 完成前暂存的待发送业务帧队列 */
  pendingMessages = [];

  /** 是否已被异地登录踢下线或鉴权失败，停止自动重连 */
  stopReconnect = false;

  /** 当前展示中的掉线重连提示实例，仅在真正连通后关闭并提示重连成功 */
  reconnectNotice = null;

  /**
   * 创建 WsSocket 的实例
   *
   * @param {Function} urlCallBack url闭包函数
   * @param {Object} events 原生 WebSocket 绑定事件与可选 tokenProvider
   */
  constructor(urlCallBack, events) {
    this.urlCallBack = urlCallBack;

    // 定义 WebSocket 原生方法
    this.events = Object.assign(
      {
        tokenProvider: null,
        onError: (evt) => {},
        onOpen: (evt) => {},
        onClose: (evt) => {},
      },
      events
    );
  }

  /**
   * 事件绑定
   *
   * @param {String} event 事件名
   * @param {Function} callBack 回调方法
   */
  on(event, callBack) {
    // 对应 socket-instance.js
    this.onCallBacks[event] = callBack;
    return this;
  }

  /**
   * 加载 WebSocket
   */
  loadSocket() {
    // 判断当前是否已经连接
    if (this.connect != null) {
      this.connect.onerror = null;
      this.connect.onopen = null;
      this.connect.onmessage = null;
      this.connect.onclose = null;
      this.connect.close();
      this.connect = null;
    }

    this.authenticated = false;
    this.stopReconnect = false;
    this.url = this.urlCallBack();
    const connect = new WebSocket(this.url);
    connect.onerror = this.onError.bind(this);
    connect.onopen = this.onOpen.bind(this);
    connect.onmessage = this.onMessage.bind(this);
    connect.onclose = this.onClose.bind(this);
    this.connect = connect;

    if (!this.reconnectNotice) {
      useDialogueStore().SET_WS_STATUS(false);
    }
  }

  /**
   * 关闭当前挂起的掉线重连提示（若存在）
   */
  closeReconnectNotice() {
    if (this.reconnectNotice) {
      this.reconnectNotice.close();
      this.reconnectNotice = null;
    }
  }

  /**
   * 连接真正就绪（建连成功或首帧 AUTH_SUCCESS）时同步在线状态，若来自断线重连则关闭掉线提示并提示重连成功
   */
  notifyConnected() {
    useDialogueStore().SET_WS_STATUS(false);
    if (this.reconnectNotice) {
      this.closeReconnectNotice();
      ElNotification({
        title: "成功",
        message: "重连成功",
        type: "success",
        position: "top-right",
        duration: 1000,
      });
    }
  }

  /**
   * 连接 Websocket
   */
  connection() {
    this.loadSocket();
  }

  /**
   * 掉线重连 Websocket
   */
  reconnect() {
    
    /**
     * 长时间挂载页面中并且重连次数为空的时候进行提示
     */
    if (this.config.reconnect.number == 0) {
      this.closeReconnectNotice();
      ElMessageBox("当前对话链接已失效，请从关闭重新进入。", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        closeOnPressEscape: false,
        closeOnClickModal: false,
        type: "warning",
      })
        .then(() => {
          window.close();
          ElNotification({
            title: "对话链接已失效提示",
            message: "请手动关闭当前页面",
            type: "error",
            position: "top-right",
          });
        })
        .catch(() => {
          ElNotification({
            title: "对话链接已失效提示",
            message: "请手动关闭当前页面",
            type: "error",
            position: "top-right",
          });
        });
      return false;
    }
    // 掉线重连提示（避免连续失败时重复堆叠多个常驻错误弹窗）
    if (!this.reconnectNotice) {
      this.reconnectNotice = ElNotification({
        title: "掉线重连接提示",
        message: `网络连接已断开，正在尝试重新连接......`,
        type: "error",
        position: "top-right",
        duration: 0,
      });
    }
    // 掉线更改消息状态
    useDialogueStore().SET_WS_STATUS(true);
    let reconnect = this.config.reconnect;
    if (reconnect.lockReconnect || reconnect.number == 0) {
      return;
    }
    this.config.reconnect.lockReconnect = true;
    // 没连接上会一直重连，设置延迟避免请求过多
    reconnect.setTimeout && clearTimeout(reconnect.setTimeout);
    this.config.reconnect.setTimeout = setTimeout(() => {
      this.connection();
      this.config.reconnect.lockReconnect = false;
      this.config.reconnect.number--;
    }, reconnect.time);
  }

  /**
   * 解析接受的消息
   *
   * @param {Object} evt Websocket 消息
   */
  onParse(evt) {
    const res = JSON.parse(evt.data).result;

    //如果创建时间是时间戳类型则转换为 日期类型，否则新压入栈的消息的创建时间和从数据库读取出来的创建时间格式对不上，处理的时候会出异常。
    if (typeof res.createTime == "number") {
      res.createTime = this.unixToDate(res.createTime, "yyyy-MM-dd hh:mm");
    }
    return res;
  }

  /**
   * 将unix时间戳转换为指定格式
   * @param unix   时间戳【秒】
   * @param format 转换格式
   * @returns {*|string}
   */
  unixToDate(unix, format) {
    if (!unix) return unix;
    let _format = format || "yyyy-MM-dd hh:mm:ss";
    const d = new Date(unix);
    const o = {
      "M+": d.getMonth() + 1,
      "d+": d.getDate(),
      "h+": d.getHours(),
      "m+": d.getMinutes(),
      "s+": d.getSeconds(),
      "q+": Math.floor((d.getMonth() + 3) / 3),
      S: d.getMilliseconds(),
    };
    if (/(y+)/.test(_format))
      _format = _format.replace(
        RegExp.$1,
        (d.getFullYear() + "").substr(4 - RegExp.$1.length)
      );
    for (const k in o)
      if (new RegExp("(" + k + ")").test(_format))
        _format = _format.replace(
          RegExp.$1,
          RegExp.$1.length === 1
            ? o[k]
            : ("00" + o[k]).substr(("" + o[k]).length)
        );
    return _format;
  }

  /**
   * 打开连接：若配置了 tokenProvider，则立刻发送首帧 AUTH 握手并等待服务端回发 AUTH_SUCCESS 后再放行业务帧。
   *
   * @param {Object} evt Websocket 消息
   */
  onOpen(evt) {
    if (typeof this.events.tokenProvider === "function") {
      const token = this.events.tokenProvider();
      if (!token) {
        this.stopReconnect = true;
        this.connect && this.connect.close(1008, "missing accessToken");
        return;
      }
      this.connect.send(
        JSON.stringify({
          operation_type: "AUTH",
          context: token,
        })
      );
      return;
    }

    this.authenticated = true;
    this.notifyConnected();
    this.events.onOpen(evt);
    this.flushPendingMessages();

    if (this.config.heartbeat.enabled) {
      this.heartbeat();
    }
  }

  /**
   * 关闭连接（鉴权拒绝 1008 或异地登录踢下线不触发无限重连）
   *
   * @param {Object} evt Websocket 消息
   */
  onClose(evt) {
    this.authenticated = false;
    if (this.config.heartbeat.enabled) {
      clearInterval(this.config.heartbeat.setInterval);
    }
    this.events.onClose(evt);

    if (this.stopReconnect || evt?.code === 1008) {
      this.closeReconnectNotice();
      return;
    }

    if (evt.code == 1006) {
      this.reconnect();
    }
  }

  /**
   * 连接错误
   *
   * @param {Object} evt Websocket 消息
   */
  onError(evt) {
    this.events.onError(evt);
  }

  /**
   * 接收消息
   *
   * @param {Object} evt Websocket 消息
   */
  onMessage(evt) {
    const envelope = JSON.parse(evt.data);
    // 首帧鉴权成功确认：标记连接就绪、触发 onOpen 回调并冲刷排队业务帧
    if (envelope.messageResultType === "AUTH_SUCCESS") {
      this.authenticated = true;
      this.notifyConnected();
      this.events.onOpen(evt);
      this.flushPendingMessages();
      if (this.config.heartbeat.enabled) {
        this.heartbeat();
      }
      return;
    }
    // 异地登录挤下线：提示并停止自动重连，避免双端互相顶号循环
    if (envelope.messageResultType === "OFFLINE") {
      this.stopReconnect = true;
      this.authenticated = false;
      this.closeReconnectNotice();
      ElNotification({
        title: "下线提醒",
        message: typeof envelope.result === "string" ? envelope.result : "账号已在其他设备登录",
        type: "warning",
      });
      return;
    }
    // 图片权限校验失败属于系统反馈，不能当成聊天消息插入记录。
    if (envelope.messageResultType === "SYSTEM_TIPS") {
      this.onCallBacks["event_error"]?.(envelope.result);
      return;
    }
    let result = this.onParse(evt);
    // 部分推送（在线状态、系统通知等）没有 text 字段，不做商品/群名解析直接透传
    const text = result.text;
    let params = {
      ...result,
      text:
        typeof text === "string" &&
        (text.includes("goodsName") || text.includes("groupName"))
          ? JSON.parse(text)
          : text,
    };
    this.onCallBacks["event_talk"](params);
    // 指定推送消息
  }
  /**
   * WebSocket心跳检测
   */
  heartbeat() {
    console.log("WebSocket心跳检测");
    this.config.heartbeat.setInterval = setInterval(() => {
      if (this.connect && this.connect.readyState === 1 && this.authenticated) {
        this.connect.send(JSON.stringify({ operation_type: "PING" }));
      }
    }, this.config.heartbeat.time);
  }

  /**
   * 冲刷首帧 AUTH 确认前排队的业务消息。
   */
  flushPendingMessages() {
    if (!this.connect || this.connect.readyState !== 1 || !this.authenticated) {
      return;
    }
    while (this.pendingMessages.length > 0) {
      this.connect.send(this.pendingMessages.shift());
    }
  }

  /**
   * 聊天发送数据
   *
   * @param {Object} message
   */
  send(message) {
    const payload = JSON.stringify(message);
    if (!this.authenticated) {
      this.pendingMessages.push(payload);
      return;
    }
    this.connect.send(payload);
  }

  /**
   * 关闭连接
   */
  close() {
    this.authenticated = false;
    this.closeReconnectNotice();
    this.connect && this.connect.close();
  }

  /**
   * 推送消息
   *
   * @param {String} event 事件名
   * @param {Object} data 数据
   */
  emit(event, data) {
    const payload = JSON.stringify(data);
    if (this.connect && this.connect.readyState === 1) {
      if (!this.authenticated) {
        this.pendingMessages.push(payload);
        return;
      }
      this.connect.send(payload);
    } else {
      console.error("WebSocket 连接已关闭...", this.connect);
    }
  }
}

export default WsSocket;
