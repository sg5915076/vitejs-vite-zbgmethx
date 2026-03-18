import './App.css';

import { useState } from 'react';
import { Upload, Modal, Button } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import type { UploadFile } from 'antd';

function App() {
  const [open, setOpen] = useState(false);
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const handleChange = ({ fileList }: { fileList: UploadFile[] }) => {
    setFileList(fileList);
  };

  const [pdfViewerOpen, setPdfViewerOpen] = useState(false);
  const [selectedPdfUrl, setSelectedPdfUrl] = useState<string | null>(null);

  const [documents, setDocuments] = useState<
    { name: string; uploaded_by: string }[]
  >([]);

  const handleSubmit = () => {
    const newDocs = fileList.map((file) => ({
      name: file.name,
      uploaded_by: 'Sakshi Gupta',
      file: file.originFileObj as File,
    }));
    setDocuments((prev) => [...prev, ...newDocs]);
    // Clear upload state
    setFileList([]);
    setOpen(false);
  };

  const handleView = (doc: { name: string; file?: File }) => {
    if (!doc.file) {
      alert('File not found.');
      return;
    }

    const url = URL.createObjectURL(doc.file);
    setSelectedPdfUrl(url);
    setPdfViewerOpen(true);
  };

  // const documents = [
  //   { name: 'Contract1.pdf', uploaded_by: 'Sakshi Gupta' },
  //   { name: 'Contract1.pdf', uploaded_by: 'Sakshi Gupta' },
  //   { name: 'Contract1.pdf', uploaded_by: 'Sakshi Gupta' },
  // ];

  return (
    <div>
      <div className="navbar">
        <h2>EY Digital Library</h2>

        <input className="search" placeholder="Search legal documents..." />

        <Button type="primary" onClick={() => setOpen(true)}>
          Upload
        </Button>
      </div>

      <h1 className="welcome">Welcome back! Sakshi 👋</h1>

      <Modal
        title="Upload PDF Documents"
        open={open}
        onCancel={() => setOpen(false)}
        footer={[
          <Button key="cancel" onClick={() => setOpen(false)}>
            Cancel
          </Button>,
          <Button
            key="submit"
            type="primary"
            disabled={fileList.length === 0}
            onClick={handleSubmit}
          >
            Submit
          </Button>,
        ]}
      >
        <Upload
          listType="picture-card"
          fileList={fileList}
          onChange={handleChange}
          beforeUpload={() => false}
          accept=".pdf"
          maxCount={3}
        >
          {fileList.length >= 3 ? null : (
            <div>
              <PlusOutlined />
              <div style={{ marginTop: 8 }}>Upload</div>
            </div>
          )}
        </Upload>
        <p>Maximum 3 PDF files allowed.</p>
      </Modal>

      <Modal
        open={pdfViewerOpen}
        title={null}
        footer={null}
        onCancel={() => setPdfViewerOpen(false)}
        width="100vw" // Full screen width
        style={{
          top: 0,
          padding: 0,
          height: '100vh',
          maxWidth: '100vw',
          margin: 0,
        }}
        bodyStyle={{
          padding: 0,
          height: '100vh',
        }}
        maskStyle={{
          backdropFilter: 'blur(2px)', // optional
        }}
        centered={false} // VERY important: prevents center box
      >
        {selectedPdfUrl && (
          <iframe
            src={selectedPdfUrl}
            style={{
              width: '100%',
              height: '100vh',
              border: 'none',
              display: 'block',
            }}
          />
        )}
      </Modal>

      <div className="grid">
        {documents.map((doc, index) => (
          <div className="card" key={index}>
            <h3>{doc.name}</h3>
            <p>Uploaded by {doc.uploaded_by}</p>

            <div className="buttons">
              <button className="ask">Ask AI</button>
              <button className="view" onClick={() => handleView(doc)}>
                View Document
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
