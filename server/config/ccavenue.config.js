// config/ccavenue.js

let configCCavenue = {
  merchant_id:'4397663',
  access_code:'AVQY82MH91AL84YQLA',
  working_key:'6B39EA7ADCC26D539B20181D80942E35',
  redirect_url: 'https://onlineshop4u.in/payment/response',
  cancel_url: 'https://onlineshop4u.in/payment/cancel',
  currency: 'INR',
  language: 'EN',
  production_url: 'https://secure.ccavenue.com/transaction/transaction.do?command=initiateTransaction',
  test_url: 'https://test.ccavenue.com/transaction/transaction.do?command=initiateTransaction'
};

export default configCCavenue;