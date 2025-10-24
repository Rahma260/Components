import React, { useState } from 'react';
import Button from './Components/Button/Button';
import InputField from './Components/InputField/InputField';
import Card from './Components/Card/Card';
import Modal from './Components/Modal/Modal';
import Alert from './Components/Alert/Alert';

const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showAlert, setShowAlert] = useState(false);

  return (
    <div style={{ padding: '20px' }}>
      <Button variant="primary" size="large" onClick={() => setShowAlert(true)}>
        Show Success Alert
      </Button>

      {showAlert && (
        <Alert
          type="success"
          message="Operation completed successfully!"
          onClose={() => setShowAlert(false)}
          duration={3000}
        />
      )}

      <InputField
        label="Email"
        type="email"
        required
        placeholder="you@example.com"
        success="Looks good!"
      />

      <Card title="User Profile" subtitle="Frontend Developer">
        <p>John Doe • San Francisco</p>
      </Card>

      <Button onClick={() => setIsModalOpen(true)}>Open Modal</Button>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Confirm Action"
        size="medium"
      >
        <p>Are you sure you want to proceed?</p>
        <div style={{ marginTop: '16px', display: 'flex', gap: '10px' }}>
          <Button variant="danger" onClick={() => setIsModalOpen(false)}>
            Delete
          </Button>
          <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
            Cancel
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default App;