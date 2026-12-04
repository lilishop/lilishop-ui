// 统一请求路径前缀在libs/axios.js中修改
import { getRequest, postRequest, putRequest, deleteRequest, postRequestWithNoForm } from "@/libs/axios";

// 下载待发货的订单列表
export const verificationCode = verificationCode => {
  return getRequest(`/order/order/getOrderByVerificationCode/${verificationCode}`);
};

// 下载待发货的订单列表
export const downLoadDeliverExcel = params => {
  return getRequest(`/order/order/downLoadDeliverExcel`, params, 'blob');
};
// 导出待发货订单
export const queryExportOrder = params => {
  return getRequest(`/order/order/queryExportOrder`, params);
};

//获取电子面单
export const getOrderFaceSheet= (orderSn,params) =>{
  return postRequest(`/order/order/${orderSn}/createElectronicsFaceSheet`,params)
}

// 上传待发货的订单列表
export const uploadDeliverExcel = params => {
  return postRequestWithNoForm(`/order/order/batchDeliver`, params );
};

// 获取普通订单列表
export const getOrderList = params => {
  return getRequest(`/order/order`, params);
};

//  导出订单列表
export const exportOrder = (params) => {
  return getRequest(`/order/order/queryExportOrder`, params,'blob')
};

// 获取普通订单详细信息
export const getOrderDetail = sn => {
  return getRequest(`/order/order/${sn}`);
};

// 订单付款
export const orderPay = sn => {
  return postRequest(`/order/order/${sn}/pay`);
};


// 修改订单备注
export const modifyOrderRemark = (sn, params) => {
  return putRequest(`/order/order/${sn}/sellerRemark`, params);
};

// 取消订单
export const cancelOrder = (sn, params) => {
  return postRequest(`/order/order/${sn}/cancel`, params);
};

// 修改收货地址
export const editOrderConsignee = (sn, params) => {
  return postRequest(`/order/order/update/${sn}/consignee`, params);
};
//获取投诉列表
export const getComplainPage = params => {
  return getRequest(`/order/complain`, params);
};
export const getOrderComplain = getComplainPage;

//获取投诉详情
export const getComplainDetail = id => {
  return getRequest(`/order/complain/${id}`);
};
export const getOrderComplainDetail = getComplainDetail;

//添加交易投诉对话
export const addOrderComplaint = params => {
  return postRequest(`/order/complain/communication`, params);
};
export const addOrderCommunication = addOrderComplaint;

// 更新投诉状态
export const storeComplain = params => {
  return putRequest(`/order/complain/status`, params);
};

// 仲裁完成投诉
export const orderComplete = (id, params) => {
  return putRequest(`/order/complain/complete/${id}`, params);
};

//商家申诉
export const appeal = params => {
  return putRequest(`/order/complain/appeal`, params);
};

//获取订单日志
export const getOrderLog = (sn, params) => {
  return getRequest(`/orderLog/${sn}`, params);
};

// 订单发货（整单 / 拆单 / 无需配送）
export const orderFulfill = (orderSn, params) => {
  return postRequest(`/order/order/${orderSn}/fulfill`, params, {
    "Content-type": "application/json",
  });
};

// 订单发货
export const orderShunFengDelivery = (sn) => {
  return postRequest(`/order/order/${sn}/shunfeng/delivery`);
};

// 获取商家选中的物流公司
export const getLogisticsChecked = () => {
  return getRequest(`/other/logistics/getChecked`);
};

// 订单核验
export const orderTake = (sn, verificationCode) => {
  return putRequest(`/order/order/take/${sn}/${verificationCode}`);
};

export const previewVerification = (code) => {
  return getRequest(`/order/order/verification/preview`, { code });
};

export const confirmVerification = (code) => {
  return postRequestWithNoForm(`/order/order/verification/confirm`, { code });
};

export const getVerificationRecords = (params) => {
  return getRequest(`/order/order/verification/records`, params);
};

// 售后服务单
export const afterSaleOrderPage = params => {
  return getRequest(`/order/afterSale/page`, params);
};
export const getAfterSaleOrderPage = afterSaleOrderPage;

// 售后服务单详情
export const afterSaleOrderDetail = sn => {
  return getRequest(`/order/afterSale/${sn}`);
};
export const getAfterSaleOrderDetail = afterSaleOrderDetail;

// 获取售后原因分页列表
export const getAfterSaleReasonPage = params => {
  return getRequest(`/order/afterSaleReason/getByPage`, params);
};

// 删除售后原因
export const delAfterSaleReason = id => {
  return deleteRequest(`/order/afterSaleReason/delByIds/${id}`);
};

// 添加售后原因
export const addAfterSaleReason = params => {
  return postRequest(`/order/afterSaleReason`, params);
};

// 修改售后原因
export const editAfterSaleReason = (id, params) => {
  return putRequest(`/order/afterSaleReason/update/${id}`, params);
};

// 售后单商家收货信息
export const storeAddress = sn => {
  return getRequest(`/order/afterSale/getStoreAfterSaleAddress/${sn}`);
};

// 售后退款
export const refundPrice = (afterSaleSn, params) => {
  return putRequest(`/order/afterSale/refund/${afterSaleSn}`, params);
};

// 商家审核
export const afterSaleSellerReview = (sn, params) => {
  return putRequest(`/order/afterSale/review/${sn}`, params);
};

// 商家确认收货
export const afterSaleSellerConfirm = (sn, params) => {
  return putRequest(`/order/afterSale/confirm/${sn}`, params);
};

// 商家换货业务发货
export const afterSaleSellerDelivery = (sn, params) => {
  return postRequest(`/order/afterSale/${sn}/delivery`, params);
};
//查询物流
export const getTraces = (sn, params) => {
  return getRequest(`/order/order/getTraces/${sn}`, params);
};
//售后单查询物流
export const getSellerDeliveryTraces = (sn, params) => {
  return getRequest(`/order/afterSale/getSellerDeliveryTraces/${sn}`, params);
};
//售后单查询物流
export const getAfterSaleTraces = (sn, params) => {
  return getRequest(`/order/afterSale/getDeliveryTraces/${sn}`, params);
};
//获取发票列表
export const getReceiptPage = params => {
  return getRequest(`/trade/receipt`, params);
};

//获取发票详情
export const getReceiptDetail = id => {
  return getRequest(`/trade/receipt/get/${id}`);
};

//开发票
export const invoicing = (id, params) => {
  return postRequest(`/trade/receipt/${id}/invoicing`, params);
};

//获取电子发票开启状态与开票主体模式
export const getElectronicInvoiceMode = () => {
  return getRequest(`/trade/receipt/electronic/mode`);
};

//百望电子发票开具
export const issueElectronicInvoice = id => {
  return postRequest(`/trade/receipt/${id}/electronic/issue`);
};

//重推失败的百望电子发票
export const retryElectronicInvoice = id => {
  return postRequest(`/trade/receipt/${id}/electronic/retry`);
};

//百望电子发票快捷冲红
export const fastRedElectronicInvoice = (id, params) => {
  return postRequest(`/trade/receipt/${id}/electronic/red`, params);
};

//查询包裹列表
export const getPackage = (orderSn) => {
  return getRequest(`/order/order/getPackage/${orderSn}`);
}

//查询物流
export const getTracesList = (sn) => {
  return getRequest(`/order/order/getTracesList/${sn}`);
}

// 获取订单数量统计
export const getOrderNum = (params) => {
  return getRequest(`/order/order/orderNum`, params);
}

// 获取售后数量统计
export const getAfterSaleNumVO = (params) => {
  return getRequest(`/order/afterSale/afterSaleNumVO`, params);
}
