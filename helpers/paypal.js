const paypal = require("paypal-rest-sdk");

paypal.configure({
    mode: "sandbox",
    client_id: "AdUoPxfb7AWKq5rly2gdYQWRW98zyThcdaSskBjfWpNCNC_tZCDQhn8JAlh3VJ_OOlbjXC2tRHEyjYlC",
    client_secret: "EF4MRFN2VlPWyo9RIaGHPxPqSsQIUXkFrW9Vk-CX0NTT5bMwbxSMItQgQg5vK5eK1MjO29VGmwQpSXsL",
});

module.exports = paypal;