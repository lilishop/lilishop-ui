import { ElMessage } from "element-plus";

// 表单中必填校验（去除纯空格）
export function validateRequired(_rule, value, callback) {
  const isEmpty =
    value === undefined ||
    value === null ||
    (typeof value === "string" ? value.trim() === "" : value === "");
  if (!isEmpty) {
    callback();
  } else {
    callback(new Error("必填项不能为空"));
  }
}

// 验证必填项（Element Plus 表单校验为异步，返回 Promise，失败时定位首个错误项）
export function handleSubmit(that, name) {
  return new Promise((resolve, reject) => {
    const form = that?.$refs?.[name];
    if (!form) {
      ElMessage.error("表单未就绪，请稍后重试");
      reject(new Error("form ref missing"));
      return;
    }
    form.validate((valid, invalidFields) => {
      if (valid) {
        resolve(true);
      } else {
        const firstKey = invalidFields ? Object.keys(invalidFields)[0] : "";
        const firstMsg =
          (firstKey && invalidFields[firstKey]?.[0]?.message) || "请检查表单填写内容";
        if (firstKey) {
          form.scrollToField?.(firstKey);
        }
        ElMessage.error(firstMsg);
        reject(new Error("validation failed"));
      }
    });
  });
}
