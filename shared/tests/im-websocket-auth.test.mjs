/**
 * IM WebSocket 客户端（WsSocket）首帧 AUTH 握手与安全断连回归测试
 * 验证：URL 不携带令牌、建连首帧立即发 AUTH、鉴权确认前业务帧排队并在 AUTH_SUCCESS 后冲刷、1008/OFFLINE 不无限重连。
 *
 * @author Bulbasaur
 * @since 2026-12-06
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../../im/src/stores/dialogue", () => ({
  useDialogueStore: () => ({
    SET_WS_STATUS: vi.fn(),
  }),
}));

vi.mock("element-plus", () => ({
  ElNotification: vi.fn(() => ({ close: vi.fn() })),
  ElMessageBox: vi.fn(() => Promise.resolve()),
}));

import { ElNotification } from "element-plus";
import WsSocket from "../../im/src/plugins/ws-socket.js";

describe("WsSocket 首帧 AUTH 握手协议", () => {
  const createdSockets = [];
  const originalWebSocket = globalThis.WebSocket;

  beforeEach(() => {
    createdSockets.length = 0;
    vi.clearAllMocks();

    globalThis.WebSocket = class MockWebSocket {
      constructor(url) {
        this.url = url;
        this.readyState = 1;
        this.sent = [];
        this.closedWith = null;
        createdSockets.push(this);
      }

      send(payload) {
        this.sent.push(payload);
      }

      close(code, reason) {
        this.closedWith = { code, reason };
      }
    };
  });

  afterEach(() => {
    vi.useRealTimers();
    globalThis.WebSocket = originalWebSocket;
    vi.restoreAllMocks();
  });

  it("连接干净 URL，首帧发 AUTH，鉴权完成前排队业务消息并在 AUTH_SUCCESS 后冲刷", () => {
    const onOpenSpy = vi.fn();
    const onTalkSpy = vi.fn();
    const ws = new WsSocket(() => "ws://127.0.0.1:8885/lili/webSocket", {
      tokenProvider: () => "jwt-secret-token",
      onOpen: onOpenSpy,
    });
    ws.on("event_talk", onTalkSpy);
    ws.connection();

    expect(createdSockets).toHaveLength(1);
    const raw = createdSockets[0];
    expect(raw.url).toBe("ws://127.0.0.1:8885/lili/webSocket");
    expect(raw.url).not.toContain("jwt-secret-token");

    // 1. 建连立即发 AUTH 帧，此时尚未触发业务 onOpen
    raw.onopen({});
    expect(raw.sent).toEqual([JSON.stringify({ operation_type: "AUTH", context: "jwt-secret-token" })]);
    expect(onOpenSpy).not.toHaveBeenCalled();

    // 2. AUTH_SUCCESS 到达前的业务发送暂存排队
    ws.emit("event_talk", { operation_type: "MESSAGE", context: "queued-msg" });
    expect(raw.sent).toHaveLength(1);

    // 3. 收到 AUTH_SUCCESS：触发 onOpen 并冲刷队列，不误派发到 event_talk
    raw.onmessage({ data: JSON.stringify({ messageResultType: "AUTH_SUCCESS", result: "ok" }) });
    expect(onOpenSpy).toHaveBeenCalledTimes(1);
    expect(onTalkSpy).not.toHaveBeenCalled();
    expect(raw.sent).toHaveLength(2);
    expect(JSON.parse(raw.sent[1])).toEqual({ operation_type: "MESSAGE", context: "queued-msg" });
  });

  it("收到 OFFLINE 或 1008 鉴权拒绝关闭码时停止自动重连", () => {
    const ws = new WsSocket(() => "ws://127.0.0.1:8885/lili/webSocket", {
      tokenProvider: () => "expired-token",
    });
    const reconnectSpy = vi.spyOn(ws, "reconnect");
    ws.connection();

    const raw = createdSockets[0];
    raw.onclose({ code: 1008 });
    expect(reconnectSpy).not.toHaveBeenCalled();

    raw.onmessage({ data: JSON.stringify({ messageResultType: "OFFLINE", result: "用户异地登陆" }) });
    raw.onclose({ code: 1006 });
    expect(reconnectSpy).not.toHaveBeenCalled();
  });

  it("断线重连失败时不提前提示重连成功且不堆叠错误弹窗，仅在 AUTH_SUCCESS 后关闭旧提示并提示重连成功", () => {
    vi.useFakeTimers();
    const closeNoticeSpy = vi.fn();
    ElNotification.mockImplementation(() => ({ close: closeNoticeSpy }));

    const ws = new WsSocket(() => "ws://127.0.0.1:8885/lili/webSocket", {
      tokenProvider: () => "jwt-token",
    });
    ws.connection();

    // 首次建连异常断开，弹出一次掉线提示
    createdSockets[0].onclose({ code: 1006 });
    expect(ElNotification).toHaveBeenCalledTimes(1);
    expect(ElNotification).toHaveBeenLastCalledWith(
      expect.objectContaining({ title: "掉线重连接提示", type: "error" })
    );

    // 定时器触发第一次重连：尚未 AUTH_SUCCESS 前不能提前弹「重连成功」
    vi.advanceTimersByTime(1000);
    expect(createdSockets).toHaveLength(2);
    expect(ElNotification).toHaveBeenCalledTimes(1);
    expect(closeNoticeSpy).not.toHaveBeenCalled();

    // 第一次重连仍然失败，复用原有掉线提示，不堆叠多个错误弹窗
    createdSockets[1].onclose({ code: 1006 });
    expect(ElNotification).toHaveBeenCalledTimes(1);

    // 第二次重连触发并完成首帧 AUTH_SUCCESS，关闭旧提示并弹出「重连成功」
    vi.advanceTimersByTime(1000);
    expect(createdSockets).toHaveLength(3);
    createdSockets[2].onopen({});
    expect(ElNotification).toHaveBeenCalledTimes(1);

    createdSockets[2].onmessage({ data: JSON.stringify({ messageResultType: "AUTH_SUCCESS", result: "ok" }) });
    expect(closeNoticeSpy).toHaveBeenCalledTimes(1);
    expect(ElNotification).toHaveBeenCalledTimes(2);
    expect(ElNotification).toHaveBeenLastCalledWith(
      expect.objectContaining({ title: "成功", message: "重连成功", type: "success" })
    );
  });
});
