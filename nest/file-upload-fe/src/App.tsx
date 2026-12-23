import { useState } from "react";
import "./App.css";

import { Button, Form, message, Upload, UploadProps } from "antd";
import axios from "axios";
import { UploadOutlined } from "@ant-design/icons";
import { RcFile } from "antd/es/upload";

function fileUpload(data: FormData) {
  return axios.post("/api/uploads", data, {
    headers: { "Content-Type": "multipart/form-data" },
  });
}

function App() {
  const [fileList, setFileList] = useState<UploadProps["fileList"]>([]);

  const onRemove: UploadProps["onRemove"] = (file) => {
    const files = fileList!.filter((c) => c.uid !== file.uid);
    setFileList(files);
  };

  const onBeforeUpload = async (file: RcFile) => {
    const formData = new FormData();
    formData.append("file", file);
    await fileUpload(formData);
    setFileList([...fileList!, file]);

    message.success("upload success");
  };

  const onBeforeUpload2 = async (file: RcFile) => {
    setFileList([...fileList!, file]);
  };

  const onUploadAll = async () => {
    const formData = new FormData();
    fileList!.forEach((c) => {
      formData.append("files", c as RcFile);
    });

    await fileUpload(formData);
    message.success("upload success");
  };

  return (
    <>
      <Upload
        fileList={fileList}
        onRemove={onRemove}
        beforeUpload={onBeforeUpload2}
      >
        <Button icon={<UploadOutlined />}>选择文件</Button>
      </Upload>
      <Button onClick={onUploadAll}>上传多个文件</Button>
    </>
  );
}

export default App;
