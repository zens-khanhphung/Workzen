import { useEffect, useState } from 'react';
import { testConnection } from '../services/database';
import { ref, set, get } from 'firebase/database';
import { db } from '../firebase';

interface TestData {
  text: string;
  timestamp: number;
}

function DatabaseTest() {
  const [connected, setConnected] = useState<boolean | null>(null);
  const [testData, setTestData] = useState<TestData | null>(null);

  useEffect(() => {
    checkConnection();
  }, []);

  const checkConnection = async () => {
    const isConnected = await testConnection();
    setConnected(isConnected);
  };

  const writeTestData = async () => {
    try {
      const testRef = ref(db, 'test/message');
      await set(testRef, {
        text: 'Hello Firebase!',
        timestamp: Date.now()
      });
      alert('Data written successfully!');
    } catch (error) {
      alert('Error writing data: ' + (error as Error).message);
    }
  };

  const readTestData = async () => {
    try {
      const testRef = ref(db, 'test/message');
      const snapshot = await get(testRef);
      if (snapshot.exists()) {
        setTestData(snapshot.val() as TestData);
      } else {
        alert('No data found');
      }
    } catch (error) {
      alert('Error reading data: ' + (error as Error).message);
    }
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px', marginBottom: '20px' }}>
      <h2>🔥 Firebase Realtime Database Test</h2>

      <div style={{ marginBottom: '20px' }}>
        <h3>Connection Status</h3>
        <p style={{ fontSize: '18px', fontWeight: 'bold' }}>
          Status: {connected === null ? '⏳ Checking...' : connected ? '✅ Connected' : '❌ Disconnected'}
        </p>
        <button onClick={checkConnection} style={{ padding: '8px 16px', cursor: 'pointer' }}>
          🔄 Refresh Connection
        </button>
      </div>

      <div style={{ marginTop: '20px' }}>
        <h3>Test Write/Read Operations</h3>
        <button
          onClick={writeTestData}
          style={{ padding: '8px 16px', marginRight: '10px', cursor: 'pointer', background: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px' }}
        >
          ✍️ Write Test Data
        </button>
        <button
          onClick={readTestData}
          style={{ padding: '8px 16px', cursor: 'pointer', background: '#2196F3', color: 'white', border: 'none', borderRadius: '4px' }}
        >
          📖 Read Test Data
        </button>

        {testData && (
          <div style={{ marginTop: '15px' }}>
            <h4>📊 Retrieved Data:</h4>
            <pre style={{ background: '#f5f5f5', padding: '15px', borderRadius: '4px', overflow: 'auto' }}>
              {JSON.stringify(testData, null, 2)}
            </pre>
          </div>
        )}
      </div>

      <div style={{ marginTop: '20px', padding: '10px', background: '#fff3cd', borderRadius: '4px' }}>
        <p style={{ margin: 0, fontSize: '14px' }}>
          💡 <strong>Tip:</strong> Mở Firebase Console để xem data realtime khi bạn write/read!
        </p>
      </div>
    </div>
  );
}

export default DatabaseTest;
