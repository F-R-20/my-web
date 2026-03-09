function handleRegister() {
   const username = document.getElementById('username').value;
   const password = document.getElementById('password').value;
   const confirmPassword = document.getElementById('confirm-password').value;
   const messageElement = document.getElementById('message');
   // 验证密码是否匹配
   if (password !== confirmPassword) {
       messageElement.textContent = '密码和确认密码不匹配！';
       messageElement.style.color = 'red';
       return false; // 阻止表单提交
   }
   // 注册成功提示
   messageElement.textContent = '注册成功！';
   messageElement.style.color = 'green';
   return false; // 阻止表单提交
}