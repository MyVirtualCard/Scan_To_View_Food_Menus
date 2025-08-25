import React, { useState } from 'react';

const BluetoothReceiptPrinter = () => {
  const [isPrinting, setIsPrinting] = useState(false);
  const [printerStatus, setPrinterStatus] = useState('');
  const [testOutput, setTestOutput] = useState([]);

  // Mock Bluetooth implementation for testing
  const mockBluetooth = {
    requestDevice: async () => ({
      name: 'MOCK_PRINTER',
      gatt: {
        connect: async () => ({
          getPrimaryService: async (uuid) => ({
            getCharacteristic: async (uuid) => ({
              writeValue: async (data) => {
                const decoded = new TextDecoder().decode(data);
                setTestOutput(prev => [...prev, `WRITE: ${decoded}`]);
                return Promise.resolve();
              }
            })
          }),
          disconnect: () => Promise.resolve()
        })
      }
    })
  };

  // Use mock in development, real API in production
  const getBluetooth = () => {
    return import.meta.env.NODE_ENV === 'development' 
      ? mockBluetooth 
      : navigator.bluetooth;
  };

  const printViaBluetooth = async () => {
    const bluetooth = getBluetooth();
    
    if (!bluetooth) {
      setPrinterStatus('Bluetooth not available');
      return;
    }

    setIsPrinting(true);
    setPrinterStatus('Starting print process...');
    setTestOutput([]);

    try {
      setPrinterStatus('Connecting to printer...');
      setTestOutput(prev => [...prev, 'Attempting to connect...']);

      const device = await bluetooth.requestDevice({
        acceptAllDevices: true,
        optionalServices: ['000018f0-0000-1000-8000-00805f9b34fb']
      });

      setPrinterStatus(`Connected to: ${device.name}`);
      setTestOutput(prev => [...prev, `Connected to device: ${device.name || 'Unknown'}`]);

      // Prepare and send receipt data
      const receiptData = prepareReceiptData();
      setPrinterStatus('Sending print data...');
      
      if (bluetooth === mockBluetooth) {
        // For mock, we need to simulate the full chain
        const server = await device.gatt.connect();
        const service = await server.getPrimaryService('000018f0-0000-1000-8000-00805f9b34fb');
        const characteristic = await service.getCharacteristic('00002af1-0000-1000-8000-00805f9b34fb');
        await characteristic.writeValue(receiptData);
      } else {
        // Real implementation would go here
        await device.gatt.connect()
          .then(server => server.getPrimaryService('000018f0-0000-1000-8000-00805f9b34fb'))
          .then(service => service.getCharacteristic('00002af1-0000-1000-8000-00805f9b34fb'))
          .then(char => char.writeValue(receiptData));
      }

      setPrinterStatus('Print completed successfully!');
      setTestOutput(prev => [...prev, 'Print job completed successfully']);
    } catch (error) {
      setPrinterStatus(`Error: ${error.message}`);
      setTestOutput(prev => [...prev, `ERROR: ${error.message}`]);
    } finally {
      setIsPrinting(false);
    }
  };

  const prepareReceiptData = () => {
    const commands = [];
    
    // ESC/POS commands
    commands.push(0x1B, 0x40); // Init
    commands.push(0x1B, 0x61, 0x01); // Center align
    
    // Receipt content
    const textLines = [
      "Eaton Blankenship",
      "Both Veg & Non-Veg Hotel",
      "",
      "Recent Order",
      "",
      "Eaton Blankenship",
      "589 Clarendon Street",
      "CASH/BILL",
      "080 ID-175885974722-61",
      "18 Jul 2025 11:56 AM",
      "",
      "1 Chicken Briyani       ₹150",
      "2 Parota With Curry     ₹80",
      "3 Full Meals            ₹90",
      "4 Nutton Briyani        ₹200",
      "",
      "Total:                 ₹520",
      "Discount:              -₹50",
      "Sub Total:             ₹470",
      "",
      "Thank you for your visit!"
    ];

    textLines.forEach(line => {
      commands.push(...toBytes(line + '\n'));
    });

    // Paper cut
    commands.push(0x1D, 0x56, 0x41, 0x10);

    return new Uint8Array(commands);
  };

  const toBytes = (str) => {
    return [...str].map(c => c.charCodeAt(0));
  };

  return (
    <div >
   
      
  



   
    </div>
  );
};

export default BluetoothReceiptPrinter;