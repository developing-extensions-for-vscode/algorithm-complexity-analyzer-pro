/**
 * 🎓 Templates HTML para Plataforma Educacional
 * Interfaces elegantes para alunos e professores
 */

class EducationalTemplates {

    /**
     * 👨‍🎓 Login do Aluno
     */
    static getStudentLoginHTML() {
        return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Login do Aluno - Estácio</title>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }

                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #fff;
                }

                .login-container {
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(20px);
                    border-radius: 20px;
                    padding: 40px;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
                    width: 100%;
                    max-width: 450px;
                    animation: slideIn 0.5s ease-out;
                }

                @keyframes slideIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                .header {
                    text-align: center;
                    margin-bottom: 30px;
                }

                .logo {
                    width: 80px;
                    height: 80px;
                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 40px;
                    margin: 0 auto 20px;
                    animation: pulse 2s infinite;
                }

                @keyframes pulse {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.05); }
                }

                .title {
                    font-size: 1.8rem;
                    font-weight: 600;
                    margin-bottom: 10px;
                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .subtitle {
                    opacity: 0.9;
                    font-size: 1rem;
                }

                .form-group {
                    margin-bottom: 20px;
                }

                .form-label {
                    display: block;
                    margin-bottom: 8px;
                    font-weight: 500;
                    font-size: 0.9rem;
                }

                .form-input {
                    width: 100%;
                    padding: 15px;
                    background: rgba(255, 255, 255, 0.1);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    border-radius: 10px;
                    color: #fff;
                    font-size: 1rem;
                    transition: all 0.3s ease;
                }

                .form-input::placeholder {
                    color: rgba(255, 255, 255, 0.6);
                }

                .form-input:focus {
                    outline: none;
                    border-color: #ffa726;
                    background: rgba(255, 255, 255, 0.15);
                    box-shadow: 0 0 0 2px rgba(255, 167, 38, 0.3);
                }

                .login-btn {
                    width: 100%;
                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                    color: white;
                    border: none;
                    padding: 15px;
                    border-radius: 10px;
                    font-size: 1.1rem;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    margin-top: 10px;
                }

                .login-btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
                }

                .login-btn:disabled {
                    opacity: 0.6;
                    cursor: not-allowed;
                    transform: none;
                }

                .error-message {
                    background: rgba(244, 67, 54, 0.2);
                    border: 1px solid rgba(244, 67, 54, 0.4);
                    border-radius: 8px;
                    padding: 12px;
                    margin-top: 15px;
                    color: #ffcdd2;
                    font-size: 0.9rem;
                    display: none;
                }

                .links {
                    text-align: center;
                    margin-top: 25px;
                    padding-top: 20px;
                    border-top: 1px solid rgba(255, 255, 255, 0.1);
                }

                .link {
                    color: #ffa726;
                    text-decoration: none;
                    font-weight: 500;
                    transition: all 0.3s ease;
                    margin: 0 10px;
                }

                .link:hover {
                    text-decoration: underline;
                    opacity: 0.8;
                }

                .loading {
                    display: none;
                    text-align: center;
                    margin-top: 10px;
                }

                .spinner {
                    border: 2px solid rgba(255, 255, 255, 0.3);
                    border-radius: 50%;
                    border-top: 2px solid #ffa726;
                    width: 20px;
                    height: 20px;
                    animation: spin 1s linear infinite;
                    display: inline-block;
                    margin-right: 10px;
                }

                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            </style>
        </head>
        <body>
            <div class="login-container">
                <div class="header">
                    <div class="logo">👨‍🎓</div>
                    <h1 class="title">Portal do Aluno</h1>
                    <p class="subtitle">Universidade Estácio</p>
                </div>

                <form id="loginForm">
                    <div class="form-group">
                        <label class="form-label" for="email">📧 Email Institucional</label>
                        <input
                            type="email"
                            id="email"
                            class="form-input"
                            placeholder="seu.email@estacio.br"
                            required
                        >
                    </div>

                    <div class="form-group">
                        <label class="form-label" for="studentId">🎓 Matrícula</label>
                        <input
                            type="text"
                            id="studentId"
                            class="form-input"
                            placeholder="Digite sua matrícula"
                            required
                        >
                    </div>

                    <button type="submit" class="login-btn" id="loginBtn">
                        🚀 Entrar na Plataforma
                    </button>

                    <div class="loading" id="loading">
                        <div class="spinner"></div>
                        <span>Fazendo login...</span>
                    </div>

                    <div class="error-message" id="errorMessage"></div>
                </form>

                <div class="links">
                    <a href="#" class="link" onclick="showRegister()">📝 Primeiro acesso? Cadastre-se</a>
                </div>
            </div>

            <script>
                const vscode = acquireVsCodeApi();

                document.getElementById('loginForm').addEventListener('submit', function(e) {
                    e.preventDefault();

                    const email = document.getElementById('email').value;
                    const studentId = document.getElementById('studentId').value;
                    const loginBtn = document.getElementById('loginBtn');
                    const loading = document.getElementById('loading');
                    const errorMessage = document.getElementById('errorMessage');

                    // Validação básica
                    if (!email || !studentId) {
                        showError('Por favor, preencha todos os campos.');
                        return;
                    }

                    // Mostrar loading
                    loginBtn.disabled = true;
                    loading.style.display = 'block';
                    errorMessage.style.display = 'none';

                    // Enviar para VS Code
                    vscode.postMessage({
                        command: 'login',
                        email: email,
                        studentId: studentId
                    });
                });

                // Receber mensagens do VS Code
                window.addEventListener('message', event => {
                    const message = event.data;

                    if (message.command === 'loginError') {
                        showError(message.error);
                        document.getElementById('loginBtn').disabled = false;
                        document.getElementById('loading').style.display = 'none';
                    }
                });

                function showError(message) {
                    const errorDiv = document.getElementById('errorMessage');
                    errorDiv.textContent = message;
                    errorDiv.style.display = 'block';
                }

                function showRegister() {
                    vscode.postMessage({
                        command: 'showRegister'
                    });
                }

                // Animação de entrada
                document.addEventListener('DOMContentLoaded', function() {
                    document.querySelector('.login-container').style.opacity = '0';
                    setTimeout(() => {
                        document.querySelector('.login-container').style.opacity = '1';
                    }, 100);
                });
            </script>
        </body>
        </html>
        `;
    }

    /**
     * 📝 Cadastro do Aluno
     */
    static getStudentRegisterHTML() {
        return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Cadastro do Aluno - Estácio</title>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }

                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #fff;
                    padding: 20px;
                }

                .register-container {
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(20px);
                    border-radius: 20px;
                    padding: 40px;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
                    width: 100%;
                    max-width: 500px;
                    animation: slideIn 0.5s ease-out;
                    max-height: 90vh;
                    overflow-y: auto;
                }

                @keyframes slideIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                .header {
                    text-align: center;
                    margin-bottom: 30px;
                }

                .logo {
                    width: 80px;
                    height: 80px;
                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 40px;
                    margin: 0 auto 20px;
                    animation: pulse 2s infinite;
                }

                @keyframes pulse {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.05); }
                }

                .title {
                    font-size: 1.8rem;
                    font-weight: 600;
                    margin-bottom: 10px;
                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .subtitle {
                    opacity: 0.9;
                    font-size: 1rem;
                }

                .form-row {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 15px;
                    margin-bottom: 20px;
                }

                .form-group {
                    margin-bottom: 20px;
                }

                .form-label {
                    display: block;
                    margin-bottom: 8px;
                    font-weight: 500;
                    font-size: 0.9rem;
                }

                .form-input, .form-select {
                    width: 100%;
                    padding: 15px;
                    background: rgba(255, 255, 255, 0.1);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    border-radius: 10px;
                    color: #fff;
                    font-size: 1rem;
                    transition: all 0.3s ease;
                }

                .form-input::placeholder {
                    color: rgba(255, 255, 255, 0.6);
                }

                .form-input:focus, .form-select:focus {
                    outline: none;
                    border-color: #ffa726;
                    background: rgba(255, 255, 255, 0.15);
                    box-shadow: 0 0 0 2px rgba(255, 167, 38, 0.3);
                }

                .form-select {
                    cursor: pointer;
                }

                .form-select option {
                    background: #333;
                    color: #fff;
                }

                .key-input-group {
                    position: relative;
                }

                .key-toggle {
                    position: absolute;
                    right: 15px;
                    top: 50%;
                    transform: translateY(-50%);
                    background: none;
                    border: none;
                    color: #ffa726;
                    cursor: pointer;
                    font-size: 1.2rem;
                }

                .register-btn {
                    width: 100%;
                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                    color: white;
                    border: none;
                    padding: 15px;
                    border-radius: 10px;
                    font-size: 1.1rem;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    margin-top: 10px;
                }

                .register-btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
                }

                .register-btn:disabled {
                    opacity: 0.6;
                    cursor: not-allowed;
                    transform: none;
                }

                .error-message, .success-message {
                    border-radius: 8px;
                    padding: 12px;
                    margin-top: 15px;
                    font-size: 0.9rem;
                    display: none;
                }

                .error-message {
                    background: rgba(244, 67, 54, 0.2);
                    border: 1px solid rgba(244, 67, 54, 0.4);
                    color: #ffcdd2;
                }

                .success-message {
                    background: rgba(76, 175, 80, 0.2);
                    border: 1px solid rgba(76, 175, 80, 0.4);
                    color: #c8e6c9;
                }

                .key-info {
                    background: rgba(33, 150, 243, 0.2);
                    border: 1px solid rgba(33, 150, 243, 0.4);
                    border-radius: 8px;
                    padding: 15px;
                    margin-bottom: 20px;
                    color: #bbdefb;
                    font-size: 0.9rem;
                }

                .loading {
                    display: none;
                    text-align: center;
                    margin-top: 10px;
                }

                .spinner {
                    border: 2px solid rgba(255, 255, 255, 0.3);
                    border-radius: 50%;
                    border-top: 2px solid #ffa726;
                    width: 20px;
                    height: 20px;
                    animation: spin 1s linear infinite;
                    display: inline-block;
                    margin-right: 10px;
                }

                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }

                .links {
                    text-align: center;
                    margin-top: 25px;
                    padding-top: 20px;
                    border-top: 1px solid rgba(255, 255, 255, 0.1);
                }

                .link {
                    color: #ffa726;
                    text-decoration: none;
                    font-weight: 500;
                    transition: all 0.3s ease;
                }

                .link:hover {
                    text-decoration: underline;
                    opacity: 0.8;
                }

                @media (max-width: 600px) {
                    .form-row {
                        grid-template-columns: 1fr;
                    }
                }
            </style>
        </head>
        <body>
            <div class="register-container">
                <div class="header">
                    <div class="logo">📝</div>
                    <h1 class="title">Cadastro de Aluno</h1>
                    <p class="subtitle">Universidade Estácio</p>
                </div>

                <div class="key-info">
                    🔑 <strong>Chave de Acesso Necessária:</strong> Você precisa da chave exclusiva para alunos da Estácio para se cadastrar na plataforma.
                </div>

                <form id="registerForm">
                    <div class="form-group">
                        <label class="form-label" for="accessKey">🔑 Chave de Acesso da Estácio</label>
                        <div class="key-input-group">
                            <input
                                type="password"
                                id="accessKey"
                                class="form-input"
                                placeholder="Digite a chave de acesso fornecida pela instituição"
                                required
                            >
                            <button type="button" class="key-toggle" onclick="toggleKeyVisibility()">👁️</button>
                        </div>
                    </div>

                    <div class="form-group">
                        <label class="form-label" for="name">👤 Nome Completo</label>
                        <input
                            type="text"
                            id="name"
                            class="form-input"
                            placeholder="Seu nome completo"
                            required
                        >
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label" for="email">📧 Email</label>
                            <input
                                type="email"
                                id="email"
                                class="form-input"
                                placeholder="seu.email@estacio.br"
                                required
                            >
                        </div>

                        <div class="form-group">
                            <label class="form-label" for="studentId">🎓 Matrícula</label>
                            <input
                                type="text"
                                id="studentId"
                                class="form-input"
                                placeholder="Número da matrícula"
                                required
                            >
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label" for="course">📚 Curso</label>
                            <select id="course" class="form-select" required>
                                <option value="">Selecione seu curso</option>
                                <option value="Ciência da Computação">Ciência da Computação</option>
                                <option value="Engenharia de Software">Engenharia de Software</option>
                                <option value="Sistemas de Informação">Sistemas de Informação</option>
                                <option value="Análise e Desenvolvimento de Sistemas">Análise e Desenvolvimento de Sistemas</option>
                                <option value="Engenharia da Computação">Engenharia da Computação</option>
                                <option value="Outros">Outros</option>
                            </select>
                        </div>

                        <div class="form-group">
                            <label class="form-label" for="semester">📅 Período/Semestre</label>
                            <select id="semester" class="form-select" required>
                                <option value="">Selecione o período</option>
                                <option value="1">1º Período</option>
                                <option value="2">2º Período</option>
                                <option value="3">3º Período</option>
                                <option value="4">4º Período</option>
                                <option value="5">5º Período</option>
                                <option value="6">6º Período</option>
                                <option value="7">7º Período</option>
                                <option value="8">8º Período</option>
                                <option value="9">9º Período</option>
                                <option value="10">10º Período</option>
                            </select>
                        </div>
                    </div>

                    <div class="form-group">
                        <label class="form-label" for="phone">📱 Telefone (Opcional)</label>
                        <input
                            type="tel"
                            id="phone"
                            class="form-input"
                            placeholder="(XX) XXXXX-XXXX"
                        >
                    </div>

                    <button type="submit" class="register-btn" id="registerBtn">
                        🚀 Criar Conta
                    </button>

                    <div class="loading" id="loading">
                        <div class="spinner"></div>
                        <span>Criando conta...</span>
                    </div>

                    <div class="error-message" id="errorMessage"></div>
                    <div class="success-message" id="successMessage"></div>
                </form>

                <div class="links">
                    <a href="#" class="link" onclick="showLogin()">🔙 Já tem conta? Fazer login</a>
                </div>
            </div>

            <script>
                const vscode = acquireVsCodeApi();

                document.getElementById('registerForm').addEventListener('submit', function(e) {
                    e.preventDefault();

                    const formData = {
                        accessKey: document.getElementById('accessKey').value,
                        name: document.getElementById('name').value,
                        email: document.getElementById('email').value,
                        studentId: document.getElementById('studentId').value,
                        course: document.getElementById('course').value,
                        semester: document.getElementById('semester').value,
                        phone: document.getElementById('phone').value
                    };

                    const registerBtn = document.getElementById('registerBtn');
                    const loading = document.getElementById('loading');
                    const errorMessage = document.getElementById('errorMessage');
                    const successMessage = document.getElementById('successMessage');

                    // Validação básica
                    if (!formData.accessKey || !formData.name || !formData.email ||
                        !formData.studentId || !formData.course || !formData.semester) {
                        showError('Por favor, preencha todos os campos obrigatórios.');
                        return;
                    }

                    // Mostrar loading
                    registerBtn.disabled = true;
                    loading.style.display = 'block';
                    errorMessage.style.display = 'none';
                    successMessage.style.display = 'none';

                    // Enviar para VS Code
                    vscode.postMessage({
                        command: 'register',
                        data: formData
                    });
                });

                // Receber mensagens do VS Code
                window.addEventListener('message', event => {
                    const message = event.data;

                    if (message.command === 'registerError') {
                        showError(message.error);
                        document.getElementById('registerBtn').disabled = false;
                        document.getElementById('loading').style.display = 'none';
                    } else if (message.command === 'registerSuccess') {
                        showSuccess('Cadastro realizado com sucesso! Redirecionando...');
                        setTimeout(() => {
                            // Redirecionar para login ou dashboard
                        }, 2000);
                    }
                });

                function showError(message) {
                    const errorDiv = document.getElementById('errorMessage');
                    errorDiv.textContent = message;
                    errorDiv.style.display = 'block';
                }

                function showSuccess(message) {
                    const successDiv = document.getElementById('successMessage');
                    successDiv.textContent = message;
                    successDiv.style.display = 'block';
                }

                function showLogin() {
                    vscode.postMessage({
                        command: 'showLogin'
                    });
                }

                function toggleKeyVisibility() {
                    const keyInput = document.getElementById('accessKey');
                    const toggleBtn = document.querySelector('.key-toggle');

                    if (keyInput.type === 'password') {
                        keyInput.type = 'text';
                        toggleBtn.textContent = '🙈';
                    } else {
                        keyInput.type = 'password';
                        toggleBtn.textContent = '👁️';
                    }
                }

                // Máscara para telefone
                document.getElementById('phone').addEventListener('input', function(e) {
                    let value = e.target.value.replace(/\\D/g, '');
                    if (value.length >= 11) {
                        value = value.replace(/(\\d{2})(\\d{5})(\\d{4})/, '($1) $2-$3');
                    } else if (value.length >= 7) {
                        value = value.replace(/(\\d{2})(\\d{4})(\\d{0,4})/, '($1) $2-$3');
                    } else if (value.length >= 3) {
                        value = value.replace(/(\\d{2})(\\d{0,5})/, '($1) $2');
                    } else if (value.length >= 1) {
                        value = value.replace(/(\\d{0,2})/, '($1');
                    }
                    e.target.value = value;
                });
            </script>
        </body>
        </html>
        `;
    }

    /**
     * 👨‍🏫 Login do Professor
     */
    static getTeacherLoginHTML() {
        return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Login do Professor - Estácio</title>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }

                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%);
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #fff;
                }

                .login-container {
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(20px);
                    border-radius: 20px;
                    padding: 40px;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
                    width: 100%;
                    max-width: 450px;
                    animation: slideIn 0.5s ease-out;
                }

                @keyframes slideIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                .header {
                    text-align: center;
                    margin-bottom: 30px;
                }

                .logo {
                    width: 80px;
                    height: 80px;
                    background: linear-gradient(45deg, #e74c3c, #f39c12);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 40px;
                    margin: 0 auto 20px;
                    animation: pulse 2s infinite;
                }

                @keyframes pulse {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.05); }
                }

                .title {
                    font-size: 1.8rem;
                    font-weight: 600;
                    margin-bottom: 10px;
                    background: linear-gradient(45deg, #e74c3c, #f39c12);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .subtitle {
                    opacity: 0.9;
                    font-size: 1rem;
                }

                .form-group {
                    margin-bottom: 20px;
                }

                .form-label {
                    display: block;
                    margin-bottom: 8px;
                    font-weight: 500;
                    font-size: 0.9rem;
                }

                .form-input {
                    width: 100%;
                    padding: 15px;
                    background: rgba(255, 255, 255, 0.1);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    border-radius: 10px;
                    color: #fff;
                    font-size: 1rem;
                    transition: all 0.3s ease;
                }

                .form-input::placeholder {
                    color: rgba(255, 255, 255, 0.6);
                }

                .form-input:focus {
                    outline: none;
                    border-color: #f39c12;
                    background: rgba(255, 255, 255, 0.15);
                    box-shadow: 0 0 0 2px rgba(243, 156, 18, 0.3);
                }

                .password-group {
                    position: relative;
                }

                .password-toggle {
                    position: absolute;
                    right: 15px;
                    top: 50%;
                    transform: translateY(-50%);
                    background: none;
                    border: none;
                    color: #f39c12;
                    cursor: pointer;
                    font-size: 1.2rem;
                }

                .login-btn {
                    width: 100%;
                    background: linear-gradient(45deg, #e74c3c, #f39c12);
                    color: white;
                    border: none;
                    padding: 15px;
                    border-radius: 10px;
                    font-size: 1.1rem;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    margin-top: 10px;
                }

                .login-btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
                }

                .login-btn:disabled {
                    opacity: 0.6;
                    cursor: not-allowed;
                    transform: none;
                }

                .error-message {
                    background: rgba(244, 67, 54, 0.2);
                    border: 1px solid rgba(244, 67, 54, 0.4);
                    border-radius: 8px;
                    padding: 12px;
                    margin-top: 15px;
                    color: #ffcdd2;
                    font-size: 0.9rem;
                    display: none;
                }

                .security-info {
                    background: rgba(52, 152, 219, 0.2);
                    border: 1px solid rgba(52, 152, 219, 0.4);
                    border-radius: 8px;
                    padding: 15px;
                    margin-bottom: 20px;
                    color: #85c1e9;
                    font-size: 0.9rem;
                }

                .loading {
                    display: none;
                    text-align: center;
                    margin-top: 10px;
                }

                .spinner {
                    border: 2px solid rgba(255, 255, 255, 0.3);
                    border-radius: 50%;
                    border-top: 2px solid #f39c12;
                    width: 20px;
                    height: 20px;
                    animation: spin 1s linear infinite;
                    display: inline-block;
                    margin-right: 10px;
                }

                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }

                .admin-badge {
                    display: inline-flex;
                    align-items: center;
                    background: rgba(231, 76, 60, 0.2);
                    border: 1px solid rgba(231, 76, 60, 0.4);
                    border-radius: 20px;
                    padding: 5px 15px;
                    margin-top: 10px;
                    font-size: 0.8rem;
                    color: #ffab91;
                }
            </style>
        </head>
        <body>
            <div class="login-container">
                <div class="header">
                    <div class="logo">👨‍🏫</div>
                    <h1 class="title">Portal do Professor</h1>
                    <p class="subtitle">Universidade Estácio</p>
                    <div class="admin-badge">🔒 Acesso Restrito</div>
                </div>

                <div class="security-info">
                    🛡️ <strong>Área Restrita:</strong> Este portal é exclusivo para professores autorizados. Use suas credenciais institucionais para acessar.
                </div>

                <form id="loginForm">
                    <div class="form-group">
                        <label class="form-label" for="email">📧 Email Institucional</label>
                        <input
                            type="email"
                            id="email"
                            class="form-input"
                            placeholder="professor@estacio.br"
                            required
                        >
                    </div>

                    <div class="form-group">
                        <label class="form-label" for="password">🔑 Senha</label>
                        <div class="password-group">
                            <input
                                type="password"
                                id="password"
                                class="form-input"
                                placeholder="Digite sua senha"
                                required
                            >
                            <button type="button" class="password-toggle" onclick="togglePasswordVisibility()">👁️</button>
                        </div>
                    </div>

                    <button type="submit" class="login-btn" id="loginBtn">
                        🚀 Acessar Dashboard
                    </button>

                    <div class="loading" id="loading">
                        <div class="spinner"></div>
                        <span>Verificando credenciais...</span>
                    </div>

                    <div class="error-message" id="errorMessage"></div>
                </form>
            </div>

            <script>
                const vscode = acquireVsCodeApi();

                document.getElementById('loginForm').addEventListener('submit', function(e) {
                    e.preventDefault();

                    const email = document.getElementById('email').value;
                    const password = document.getElementById('password').value;
                    const loginBtn = document.getElementById('loginBtn');
                    const loading = document.getElementById('loading');
                    const errorMessage = document.getElementById('errorMessage');

                    // Validação básica
                    if (!email || !password) {
                        showError('Por favor, preencha todos os campos.');
                        return;
                    }

                    // Mostrar loading
                    loginBtn.disabled = true;
                    loading.style.display = 'block';
                    errorMessage.style.display = 'none';

                    // Enviar para VS Code
                    vscode.postMessage({
                        command: 'login',
                        email: email,
                        password: password
                    });
                });

                // Receber mensagens do VS Code
                window.addEventListener('message', event => {
                    const message = event.data;

                    if (message.command === 'loginError') {
                        showError(message.error);
                        document.getElementById('loginBtn').disabled = false;
                        document.getElementById('loading').style.display = 'none';
                    }
                });

                function showError(message) {
                    const errorDiv = document.getElementById('errorMessage');
                    errorDiv.textContent = message;
                    errorDiv.style.display = 'block';
                }

                function togglePasswordVisibility() {
                    const passwordInput = document.getElementById('password');
                    const toggleBtn = document.querySelector('.password-toggle');

                    if (passwordInput.type === 'password') {
                        passwordInput.type = 'text';
                        toggleBtn.textContent = '🙈';
                    } else {
                        passwordInput.type = 'password';
                        toggleBtn.textContent = '👁️';
                    }
                }
            </script>
        </body>
        </html>
        `;
    }

    /**
     * 🧮 Guia Completo de Big O Notation
     */
    static getBigOStudyHTML() {
        return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Big O Notation - Guia Completo</title>
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }

                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: #fff;
                    line-height: 1.6;
                    overflow-x: hidden;
                }

                .header {
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(20px);
                    padding: 30px;
                    text-align: center;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
                }

                .title {
                    font-size: 2.5rem;
                    font-weight: 700;
                    margin-bottom: 10px;
                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 20px;
                }

                .tabs {
                    display: flex;
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 10px;
                    margin-bottom: 30px;
                    overflow: hidden;
                }

                .tab {
                    flex: 1;
                    padding: 15px 20px;
                    background: transparent;
                    color: #fff;
                    border: none;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    font-weight: 600;
                }

                .tab.active {
                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                }

                .tab-content {
                    background: rgba(255, 255, 255, 0.05);
                    border-radius: 15px;
                    padding: 30px;
                    min-height: 500px;
                }

                .tab-panel {
                    display: none;
                }

                .tab-panel.active {
                    display: block;
                }

                .complexity-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 20px;
                    margin: 20px 0;
                }

                .complexity-card {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 15px;
                    padding: 20px;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    transition: all 0.3s ease;
                }

                .complexity-card:hover {
                    transform: translateY(-5px);
                    background: rgba(255, 255, 255, 0.15);
                }

                .complexity-header {
                    display: flex;
                    align-items: center;
                    margin-bottom: 15px;
                }

                .complexity-emoji {
                    font-size: 2rem;
                    margin-right: 15px;
                }

                .complexity-title {
                    font-size: 1.3rem;
                    font-weight: 600;
                }

                .complexity-level {
                    font-size: 0.9rem;
                    opacity: 0.8;
                    margin-top: 5px;
                }

                .code-example {
                    background: rgba(0, 0, 0, 0.3);
                    border-radius: 8px;
                    padding: 15px;
                    margin: 15px 0;
                    font-family: 'Consolas', monospace;
                    font-size: 0.9rem;
                    border: 1px solid rgba(255, 255, 255, 0.1);
                }

                .progress-indicator {
                    width: 100%;
                    height: 6px;
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 3px;
                    margin: 10px 0;
                    overflow: hidden;
                }

                .progress-fill {
                    height: 100%;
                    border-radius: 3px;
                    transition: width 0.3s ease;
                }

                .excellent { background: linear-gradient(90deg, #4CAF50, #8BC34A); }
                .good { background: linear-gradient(90deg, #FFEB3B, #FFC107); }
                .poor { background: linear-gradient(90deg, #FF5722, #F44336); }
                .terrible { background: linear-gradient(90deg, #9C27B0, #E91E63); }

                .example-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
                    gap: 20px;
                    margin: 20px 0;
                }

                .interactive-demo {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 15px;
                    padding: 20px;
                    margin: 20px 0;
                }

                .btn {
                    background: linear-gradient(45deg, #667eea, #764ba2);
                    color: white;
                    border: none;
                    padding: 10px 20px;
                    border-radius: 25px;
                    cursor: pointer;
                    font-weight: 600;
                    transition: all 0.3s ease;
                    margin: 5px;
                }

                .btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
                }
            </style>
        </head>
        <body>
            <div class="header">
                <h1 class="title">🧮 Big O Notation - Guia Completo</h1>
                <p>Domine a análise de complexidade de algoritmos</p>
            </div>

            <div class="container">
                <div class="tabs">
                    <button class="tab active" onclick="showTab('basics')">📚 Fundamentos</button>
                    <button class="tab" onclick="showTab('complexities')">📊 Complexidades</button>
                    <button class="tab" onclick="showTab('examples')">💡 Exemplos</button>
                    <button class="tab" onclick="showTab('practice')">🎯 Prática</button>
                </div>

                <div class="tab-content">
                    <div id="basics-panel" class="tab-panel active">
                        <h2>📚 Fundamentos da Notação Big O</h2>

                        <p style="font-size: 1.1rem; margin-bottom: 20px; opacity: 0.9;">
                            A notação Big O é uma forma matemática de descrever o comportamento de um algoritmo
                            conforme o tamanho da entrada cresce. É fundamental para análise de eficiência.
                        </p>

                        <div class="complexity-grid">
                            <div class="complexity-card">
                                <h3>🎯 O que é Big O?</h3>
                                <p>Big O descreve o pior caso de crescimento de um algoritmo. É uma medida de quão
                                rapidamente o tempo de execução ou uso de memória cresce com o tamanho da entrada.</p>
                            </div>

                            <div class="complexity-card">
                                <h3>📈 Por que é importante?</h3>
                                <p>Permite comparar algoritmos objetivamente, prever performance com grandes volumes
                                de dados e tomar decisões informadas sobre qual algoritmo usar.</p>
                            </div>

                            <div class="complexity-card">
                                <h3>🔢 Regras Básicas</h3>
                                <p>• Ignore constantes (O(2n) = O(n))<br>
                                • Considere apenas o termo dominante<br>
                                • Analise o pior caso<br>
                                • Foque no crescimento assintótico</p>
                            </div>
                        </div>
                    </div>

                    <div id="complexities-panel" class="tab-panel">
                        <h2>📊 Principais Complexidades</h2>

                        <div class="complexity-grid">
                            <div class="complexity-card">
                                <div class="complexity-header">
                                    <span class="complexity-emoji">⚡</span>
                                    <div>
                                        <div class="complexity-title">O(1) - Constante</div>
                                        <div class="complexity-level">Excelente Performance</div>
                                    </div>
                                </div>
                                <div class="progress-indicator">
                                    <div class="progress-fill excellent" style="width: 100%"></div>
                                </div>
                                <p>Tempo de execução não muda com o tamanho da entrada.</p>
                                <div class="code-example">
// Acesso direto a array
function getFirst(array) {
    return array[0]; // O(1)
}</div>
                            </div>

                            <div class="complexity-card">
                                <div class="complexity-header">
                                    <span class="complexity-emoji">📈</span>
                                    <div>
                                        <div class="complexity-title">O(log n) - Logarítmica</div>
                                        <div class="complexity-level">Muito Boa Performance</div>
                                    </div>
                                </div>
                                <div class="progress-indicator">
                                    <div class="progress-fill excellent" style="width: 85%"></div>
                                </div>
                                <p>Divide o problema pela metade a cada passo.</p>
                                <div class="code-example">
// Busca binária
function binarySearch(arr, target) {
    let left = 0, right = arr.length - 1;
    while (left <= right) {
        let mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}</div>
                            </div>

                            <div class="complexity-card">
                                <div class="complexity-header">
                                    <span class="complexity-emoji">📏</span>
                                    <div>
                                        <div class="complexity-title">O(n) - Linear</div>
                                        <div class="complexity-level">Boa Performance</div>
                                    </div>
                                </div>
                                <div class="progress-indicator">
                                    <div class="progress-fill good" style="width: 70%"></div>
                                </div>
                                <p>Tempo cresce proporcionalmente ao tamanho da entrada.</p>
                                <div class="code-example">
// Busca linear
function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) return i;
    }
    return -1;
}</div>
                            </div>

                            <div class="complexity-card">
                                <div class="complexity-header">
                                    <span class="complexity-emoji">⚠️</span>
                                    <div>
                                        <div class="complexity-title">O(n²) - Quadrática</div>
                                        <div class="complexity-level">Performance Ruim</div>
                                    </div>
                                </div>
                                <div class="progress-indicator">
                                    <div class="progress-fill poor" style="width: 40%"></div>
                                </div>
                                <p>Geralmente envolvem loops aninhados.</p>
                                <div class="code-example">
// Bubble Sort
function bubbleSort(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            }
        }
    }
}</div>
                            </div>

                            <div class="complexity-card">
                                <div class="complexity-header">
                                    <span class="complexity-emoji">💥</span>
                                    <div>
                                        <div class="complexity-title">O(2^n) - Exponencial</div>
                                        <div class="complexity-level">Performance Terrível</div>
                                    </div>
                                </div>
                                <div class="progress-indicator">
                                    <div class="progress-fill terrible" style="width: 15%"></div>
                                </div>
                                <p>Tempo dobra a cada elemento adicional.</p>
                                <div class="code-example">
// Fibonacci recursivo (ineficiente)
function fibonacci(n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}</div>
                            </div>

                            <div class="complexity-card">
                                <div class="complexity-header">
                                    <span class="complexity-emoji">☠️</span>
                                    <div>
                                        <div class="complexity-title">O(n!) - Fatorial</div>
                                        <div class="complexity-level">Performance Extremamente Ruim</div>
                                    </div>
                                </div>
                                <div class="progress-indicator">
                                    <div class="progress-fill terrible" style="width: 5%"></div>
                                </div>
                                <p>Cresce de forma explosiva. Problema do caixeiro viajante.</p>
                                <div class="code-example">
// Todas as permutações
function permutations(arr) {
    if (arr.length <= 1) return [arr];
    const result = [];
    for (let i = 0; i < arr.length; i++) {
        const rest = arr.slice(0, i).concat(arr.slice(i + 1));
        const perms = permutations(rest);
        for (let perm of perms) {
            result.push([arr[i]].concat(perm));
        }
    }
    return result;
}</div>
                            </div>
                        </div>
                    </div>

                    <div id="examples-panel" class="tab-panel">
                        <h2>💡 Exemplos Práticos</h2>

                        <div class="example-grid">
                            <div class="interactive-demo">
                                <h3>🔍 Algoritmos de Busca</h3>
                                <p>Compare diferentes abordagens:</p>
                                <button class="btn" onclick="runSearchDemo('linear')">Busca Linear O(n)</button>
                                <button class="btn" onclick="runSearchDemo('binary')">Busca Binária O(log n)</button>
                                <div id="search-result"></div>
                            </div>

                            <div class="interactive-demo">
                                <h3>📊 Algoritmos de Ordenação</h3>
                                <p>Veja a diferença na prática:</p>
                                <button class="btn" onclick="runSortDemo('bubble')">Bubble Sort O(n²)</button>
                                <button class="btn" onclick="runSortDemo('merge')">Merge Sort O(n log n)</button>
                                <div id="sort-result"></div>
                            </div>
                        </div>
                    </div>

                    <div id="practice-panel" class="tab-panel">
                        <h2>🎯 Exercícios Práticos</h2>

                        <div class="complexity-grid">
                            <div class="complexity-card">
                                <h3>🧩 Exercício 1</h3>
                                <p>Qual a complexidade deste algoritmo?</p>
                                <div class="code-example">
function example1(arr) {
    for (let i = 0; i < arr.length; i++) {
        console.log(arr[i]);
    }
}</div>
                                <button class="btn" onclick="checkAnswer(1, 'O(n)')">O(n)</button>
                                <button class="btn" onclick="checkAnswer(1, 'O(n²)')">O(n²)</button>
                                <button class="btn" onclick="checkAnswer(1, 'O(1)')">O(1)</button>
                                <div id="answer1"></div>
                            </div>

                            <div class="complexity-card">
                                <h3>🧩 Exercício 2</h3>
                                <p>E este algoritmo?</p>
                                <div class="code-example">
function example2(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length; j++) {
            console.log(arr[i] + arr[j]);
        }
    }
}</div>
                                <button class="btn" onclick="checkAnswer(2, 'O(n)')">O(n)</button>
                                <button class="btn" onclick="checkAnswer(2, 'O(n²)')">O(n²)</button>
                                <button class="btn" onclick="checkAnswer(2, 'O(log n)')">O(log n)</button>
                                <div id="answer2"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <script>
                function showTab(tabName) {
                    // Hide all panels
                    const panels = document.querySelectorAll('.tab-panel');
                    panels.forEach(panel => panel.classList.remove('active'));

                    // Remove active from all tabs
                    const tabs = document.querySelectorAll('.tab');
                    tabs.forEach(tab => tab.classList.remove('active'));

                    // Show selected panel and activate tab
                    document.getElementById(tabName + '-panel').classList.add('active');
                    event.target.classList.add('active');
                }

                function runSearchDemo(type) {
                    const resultDiv = document.getElementById('search-result');
                    if (type === 'linear') {
                        resultDiv.innerHTML = '<p style="color: #FFA726; margin-top: 10px;">✨ Busca Linear: Verifica cada elemento sequencialmente. Para um array de 1000 elementos, pode precisar verificar até 1000 elementos.</p>';
                    } else {
                        resultDiv.innerHTML = '<p style="color: #4CAF50; margin-top: 10px;">⚡ Busca Binária: Divide o problema pela metade. Para um array de 1000 elementos, precisa de apenas ~10 verificações!</p>';
                    }
                }

                function runSortDemo(type) {
                    const resultDiv = document.getElementById('sort-result');
                    if (type === 'bubble') {
                        resultDiv.innerHTML = '<p style="color: #FF5722; margin-top: 10px;">🐌 Bubble Sort: Compara pares adjacentes. Para 1000 elementos, faz ~500.000 comparações!</p>';
                    } else {
                        resultDiv.innerHTML = '<p style="color: #4CAF50; margin-top: 10px;">🚀 Merge Sort: Divide e conquista. Para 1000 elementos, faz apenas ~10.000 comparações!</p>';
                    }
                }

                function checkAnswer(exerciseNum, answer) {
                    const answerDiv = document.getElementById('answer' + exerciseNum);
                    if (exerciseNum === 1 && answer === 'O(n)') {
                        answerDiv.innerHTML = '<p style="color: #4CAF50; margin-top: 10px;">✅ Correto! Um loop simples tem complexidade O(n).</p>';
                    } else if (exerciseNum === 2 && answer === 'O(n²)') {
                        answerDiv.innerHTML = '<p style="color: #4CAF50; margin-top: 10px;">✅ Correto! Dois loops aninhados resultam em O(n²).</p>';
                    } else {
                        answerDiv.innerHTML = '<p style="color: #FF5722; margin-top: 10px;">❌ Tente novamente! Analise quantas vezes cada operação é executada.</p>';
                    }
                }
            </script>
        </body>
        </html>
        `;
    }

    /**
     * 🤖 Chat com Gemini
     */
    static getGeminiChatHTML() {
        return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Chat com Gemini - Assistente IA</title>
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }

                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    height: 100vh;
                    display: flex;
                    flex-direction: column;
                    color: #fff;
                }

                .header {
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(20px);
                    padding: 20px;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
                    display: flex;
                    align-items: center;
                }

                .header h1 {
                    font-size: 1.5rem;
                    font-weight: 600;
                    margin-left: 15px;
                }

                .chat-container {
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                    max-height: calc(100vh - 140px);
                }

                .messages {
                    flex: 1;
                    padding: 20px;
                    overflow-y: auto;
                    scroll-behavior: smooth;
                }

                .message {
                    margin-bottom: 20px;
                    animation: fadeInUp 0.3s ease;
                }

                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                .message.user {
                    display: flex;
                    justify-content: flex-end;
                }

                .message.assistant {
                    display: flex;
                    justify-content: flex-start;
                }

                .message-content {
                    max-width: 70%;
                    padding: 15px 20px;
                    border-radius: 20px;
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                }

                .message.user .message-content {
                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                    border-radius: 20px 20px 5px 20px;
                }

                .message.assistant .message-content {
                    background: rgba(255, 255, 255, 0.15);
                    border-radius: 20px 20px 20px 5px;
                }

                .message-meta {
                    font-size: 0.8rem;
                    opacity: 0.7;
                    margin-top: 5px;
                    display: flex;
                    align-items: center;
                }

                .input-container {
                    padding: 20px;
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(20px);
                    border-top: 1px solid rgba(255, 255, 255, 0.2);
                }

                .input-group {
                    display: flex;
                    gap: 10px;
                    align-items: flex-end;
                }

                .input-field {
                    flex: 1;
                    min-height: 50px;
                    max-height: 120px;
                    padding: 15px;
                    background: rgba(255, 255, 255, 0.1);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    border-radius: 25px;
                    color: #fff;
                    font-size: 1rem;
                    font-family: inherit;
                    resize: none;
                    outline: none;
                    transition: all 0.3s ease;
                }

                .input-field::placeholder {
                    color: rgba(255, 255, 255, 0.6);
                }

                .input-field:focus {
                    border-color: #ffa726;
                    background: rgba(255, 255, 255, 0.15);
                    box-shadow: 0 0 0 2px rgba(255, 167, 38, 0.3);
                }

                .send-btn {
                    width: 50px;
                    height: 50px;
                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                    border: none;
                    border-radius: 50%;
                    color: #fff;
                    font-size: 1.2rem;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .send-btn:hover {
                    transform: scale(1.05);
                    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
                }

                .send-btn:disabled {
                    opacity: 0.6;
                    cursor: not-allowed;
                    transform: none;
                }

                .typing-indicator {
                    display: none;
                    align-items: center;
                    padding: 15px;
                    margin-bottom: 10px;
                }

                .typing-dots {
                    display: flex;
                    gap: 4px;
                    margin-left: 10px;
                }

                .dot {
                    width: 8px;
                    height: 8px;
                    background: #ffa726;
                    border-radius: 50%;
                    animation: typing 1.4s infinite;
                }

                .dot:nth-child(2) { animation-delay: 0.2s; }
                .dot:nth-child(3) { animation-delay: 0.4s; }

                @keyframes typing {
                    0%, 60%, 100% { transform: translateY(0); opacity: 0.3; }
                    30% { transform: translateY(-10px); opacity: 1; }
                }

                .quick-questions {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 10px;
                    margin-bottom: 15px;
                }

                .quick-btn {
                    background: rgba(255, 255, 255, 0.1);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    border-radius: 20px;
                    padding: 8px 15px;
                    color: #fff;
                    font-size: 0.9rem;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }

                .quick-btn:hover {
                    background: rgba(255, 255, 255, 0.2);
                    transform: translateY(-2px);
                }

                .welcome-message {
                    text-align: center;
                    padding: 40px 20px;
                    opacity: 0.8;
                }

                .welcome-message h2 {
                    margin-bottom: 15px;
                    font-size: 1.5rem;
                }

                code {
                    background: rgba(0, 0, 0, 0.3);
                    padding: 2px 6px;
                    border-radius: 4px;
                    font-family: 'Consolas', monospace;
                }

                pre {
                    background: rgba(0, 0, 0, 0.3);
                    border-radius: 8px;
                    padding: 15px;
                    margin: 10px 0;
                    overflow-x: auto;
                    border: 1px solid rgba(255, 255, 255, 0.1);
                }

                ::-webkit-scrollbar {
                    width: 6px;
                }

                ::-webkit-scrollbar-track {
                    background: rgba(255, 255, 255, 0.1);
                }

                ::-webkit-scrollbar-thumb {
                    background: rgba(255, 255, 255, 0.3);
                    border-radius: 3px;
                }
            </style>
        </head>
        <body>
            <div class="header">
                <span style="font-size: 2rem;">🤖</span>
                <h1>Assistente IA - Algoritmos & Complexidade</h1>
            </div>

            <div class="chat-container">
                <div class="messages" id="messages">
                    <div class="welcome-message">
                        <h2>👋 Olá! Eu sou seu assistente de algoritmos</h2>
                        <p>Estou aqui para ajudar com suas dúvidas sobre complexidade, Big O, algoritmos e estruturas de dados.</p>

                        <div class="quick-questions">
                            <button class="quick-btn" onclick="sendQuickQuestion('O que é Big O notation?')">O que é Big O?</button>
                            <button class="quick-btn" onclick="sendQuickQuestion('Qual a diferença entre O(n) e O(n²)?')">O(n) vs O(n²)</button>
                            <button class="quick-btn" onclick="sendQuickQuestion('Como analisar complexidade de loops aninhados?')">Loops aninhados</button>
                            <button class="quick-btn" onclick="sendQuickQuestion('Exemplos de algoritmos O(log n)')">Algoritmos O(log n)</button>
                        </div>
                    </div>
                </div>

                <div class="typing-indicator" id="typingIndicator">
                    <span>🤖 Gemini está pensando</span>
                    <div class="typing-dots">
                        <div class="dot"></div>
                        <div class="dot"></div>
                        <div class="dot"></div>
                    </div>
                </div>

                <div class="input-container">
                    <div class="input-group">
                        <textarea
                            id="messageInput"
                            class="input-field"
                            placeholder="Digite sua pergunta sobre algoritmos..."
                            rows="1"
                        ></textarea>
                        <button id="sendBtn" class="send-btn" onclick="sendMessage()">
                            📤
                        </button>
                    </div>
                </div>
            </div>

            <script>
                const vscode = acquireVsCodeApi();
                const messagesContainer = document.getElementById('messages');
                const messageInput = document.getElementById('messageInput');
                const sendBtn = document.getElementById('sendBtn');
                const typingIndicator = document.getElementById('typingIndicator');

                // Auto-resize textarea
                messageInput.addEventListener('input', function() {
                    this.style.height = 'auto';
                    this.style.height = (this.scrollHeight) + 'px';
                });

                // Send on Enter (but allow Shift+Enter for new line)
                messageInput.addEventListener('keypress', function(e) {
                    if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        sendMessage();
                    }
                });

                function sendMessage() {
                    const message = messageInput.value.trim();
                    if (!message) return;

                    // Add user message
                    addMessage('user', message);

                    // Clear input
                    messageInput.value = '';
                    messageInput.style.height = 'auto';

                    // Show typing indicator
                    showTyping();

                    // Send to VS Code
                    vscode.postMessage({
                        command: 'sendMessage',
                        text: message
                    });
                }

                function sendQuickQuestion(question) {
                    messageInput.value = question;
                    sendMessage();
                }

                function addMessage(sender, text) {
                    const messageDiv = document.createElement('div');
                    messageDiv.className = \`message \${sender}\`;

                    const time = new Date().toLocaleTimeString('pt-BR', {
                        hour: '2-digit',
                        minute: '2-digit'
                    });

                    messageDiv.innerHTML = \`
                        <div class="message-content">
                            \${formatMessage(text)}
                            <div class="message-meta">
                                \${sender === 'user' ? '👤' : '🤖'} \${time}
                            </div>
                        </div>
                    \`;

                    messagesContainer.appendChild(messageDiv);
                    messagesContainer.scrollTop = messagesContainer.scrollHeight;
                }

                function formatMessage(text) {
                    // Basic markdown-like formatting
                    return text
                        .replace(/\`([^\`]+)\`/g, '<code>$1</code>')
                        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
                        .replace(/\*([^*]+)\*/g, '<em>$1</em>')
                        .replace(/\\n/g, '<br>');
                }

                function showTyping() {
                    typingIndicator.style.display = 'flex';
                    sendBtn.disabled = true;
                    messagesContainer.scrollTop = messagesContainer.scrollHeight;
                }

                function hideTyping() {
                    typingIndicator.style.display = 'none';
                    sendBtn.disabled = false;
                }

                // Listen for messages from VS Code
                window.addEventListener('message', event => {
                    const message = event.data;

                    if (message.command === 'receiveMessage') {
                        hideTyping();
                        addMessage('assistant', message.text);
                    }
                });
            </script>
        </body>
        </html>
        `;
    }

    /**
     * 📊 Dashboard do Aluno
     */
    static getStudentDashboardHTML(user, stats) {
        return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Dashboard - ${user.name}</title>
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }

                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: #fff;
                    line-height: 1.6;
                    overflow-x: hidden;
                    min-height: 100vh;
                }

                .header {
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(20px);
                    padding: 30px;
                    text-align: center;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
                }

                .avatar {
                    width: 80px;
                    height: 80px;
                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 40px;
                    margin: 0 auto 20px;
                }

                .user-name {
                    font-size: 2rem;
                    font-weight: 600;
                    margin-bottom: 10px;
                }

                .user-level {
                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    font-size: 1.2rem;
                    font-weight: 600;
                }

                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 30px 20px;
                }

                .stats-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 20px;
                    margin-bottom: 40px;
                }

                .stat-card {
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(20px);
                    border-radius: 15px;
                    padding: 25px;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    text-align: center;
                    transition: all 0.3s ease;
                }

                .stat-card:hover {
                    transform: translateY(-5px);
                    background: rgba(255, 255, 255, 0.15);
                }

                .stat-icon {
                    font-size: 3rem;
                    margin-bottom: 15px;
                    display: block;
                }

                .stat-value {
                    font-size: 2.5rem;
                    font-weight: bold;
                    color: #ffa726;
                    margin-bottom: 5px;
                }

                .stat-label {
                    opacity: 0.9;
                    font-size: 1rem;
                }

                .progress-section {
                    margin: 40px 0;
                }

                .section-title {
                    font-size: 1.8rem;
                    font-weight: 600;
                    margin-bottom: 25px;
                    text-align: center;
                }

                .progress-card {
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(20px);
                    border-radius: 15px;
                    padding: 30px;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    margin-bottom: 20px;
                }

                .progress-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 15px;
                }

                .progress-bar {
                    width: 100%;
                    height: 12px;
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 6px;
                    overflow: hidden;
                    margin-bottom: 10px;
                }

                .progress-fill {
                    height: 100%;
                    background: linear-gradient(90deg, #4CAF50, #8BC34A);
                    border-radius: 6px;
                    transition: width 0.3s ease;
                }

                .achievements-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 15px;
                    margin: 20px 0;
                }

                .achievement {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 10px;
                    padding: 20px;
                    text-align: center;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    transition: all 0.3s ease;
                }

                .achievement.unlocked {
                    background: linear-gradient(45deg, rgba(255, 215, 0, 0.2), rgba(255, 193, 7, 0.2));
                    border-color: rgba(255, 193, 7, 0.5);
                }

                .achievement:hover {
                    transform: scale(1.05);
                }

                .achievement-icon {
                    font-size: 2.5rem;
                    margin-bottom: 10px;
                    display: block;
                }

                .achievement-title {
                    font-weight: 600;
                    margin-bottom: 5px;
                }

                .achievement-desc {
                    font-size: 0.9rem;
                    opacity: 0.8;
                }

                .recent-activity {
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(20px);
                    border-radius: 15px;
                    padding: 30px;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                }

                .activity-item {
                    display: flex;
                    align-items: center;
                    padding: 15px 0;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                }

                .activity-item:last-child {
                    border-bottom: none;
                }

                .activity-icon {
                    font-size: 1.5rem;
                    margin-right: 15px;
                    width: 40px;
                    text-align: center;
                }

                .activity-content {
                    flex: 1;
                }

                .activity-title {
                    font-weight: 600;
                    margin-bottom: 5px;
                }

                .activity-time {
                    font-size: 0.9rem;
                    opacity: 0.7;
                }

                .next-goal {
                    background: linear-gradient(45deg, rgba(103, 58, 183, 0.2), rgba(63, 81, 181, 0.2));
                    border: 1px solid rgba(103, 58, 183, 0.4);
                    border-radius: 15px;
                    padding: 25px;
                    margin-top: 30px;
                    text-align: center;
                }

                .goal-title {
                    font-size: 1.3rem;
                    font-weight: 600;
                    margin-bottom: 15px;
                }

                .goal-progress {
                    font-size: 1.1rem;
                    margin-bottom: 15px;
                }
            </style>
        </head>
        <body>
            <div class="header">
                <div class="avatar">👨‍🎓</div>
                <h1 class="user-name">${user.name}</h1>
                <p class="user-level">Nível: ${user.level}</p>
                <p>Matrícula: ${user.student_id} • ${user.course}</p>
            </div>

            <div class="container">
                <div class="stats-grid">
                    <div class="stat-card">
                        <span class="stat-icon">🏆</span>
                        <div class="stat-value">${user.total_points || 0}</div>
                        <div class="stat-label">Pontos Totais</div>
                    </div>

                    <div class="stat-card">
                        <span class="stat-icon">✅</span>
                        <div class="stat-value">${stats.completedActivities}</div>
                        <div class="stat-label">Atividades Concluídas</div>
                    </div>

                    <div class="stat-card">
                        <span class="stat-icon">📊</span>
                        <div class="stat-value">${stats.averageScore.toFixed(1)}</div>
                        <div class="stat-label">Média Geral</div>
                    </div>

                    <div class="stat-card">
                        <span class="stat-icon">⏱️</span>
                        <div class="stat-value">${user.study_hours || 0}h</div>
                        <div class="stat-label">Horas de Estudo</div>
                    </div>
                </div>

                <div class="progress-section">
                    <h2 class="section-title">📈 Seu Progresso</h2>

                    <div class="progress-card">
                        <div class="progress-header">
                            <span>Progresso no Curso</span>
                            <span>${Math.min(100, (stats.completedActivities / 20) * 100).toFixed(0)}%</span>
                        </div>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${Math.min(100, (stats.completedActivities / 20) * 100)}%"></div>
                        </div>
                        <small>Complete 20 atividades para obter certificação</small>
                    </div>
                </div>

                <div class="progress-section">
                    <h2 class="section-title">🏅 Conquistas</h2>

                    <div class="achievements-grid">
                        <div class="achievement ${stats.completedActivities >= 1 ? 'unlocked' : ''}">
                            <span class="achievement-icon">${stats.completedActivities >= 1 ? '🥇' : '🔒'}</span>
                            <div class="achievement-title">Primeiro Passo</div>
                            <div class="achievement-desc">Complete sua primeira atividade</div>
                        </div>

                        <div class="achievement ${stats.completedActivities >= 5 ? 'unlocked' : ''}">
                            <span class="achievement-icon">${stats.completedActivities >= 5 ? '🚀' : '🔒'}</span>
                            <div class="achievement-title">Em Crescimento</div>
                            <div class="achievement-desc">Complete 5 atividades</div>
                        </div>

                        <div class="achievement ${stats.completedActivities >= 10 ? 'unlocked' : ''}">
                            <span class="achievement-icon">${stats.completedActivities >= 10 ? '⭐' : '🔒'}</span>
                            <div class="achievement-title">Dedicado</div>
                            <div class="achievement-desc">Complete 10 atividades</div>
                        </div>

                        <div class="achievement ${stats.averageScore >= 8 ? 'unlocked' : ''}">
                            <span class="achievement-icon">${stats.averageScore >= 8 ? '🎯' : '🔒'}</span>
                            <div class="achievement-title">Alto Desempenho</div>
                            <div class="achievement-desc">Mantenha média 8.0+</div>
                        </div>

                        <div class="achievement ${user.total_points >= 100 ? 'unlocked' : ''}">
                            <span class="achievement-icon">${user.total_points >= 100 ? '💎' : '🔒'}</span>
                            <div class="achievement-title">Colecionador</div>
                            <div class="achievement-desc">Acumule 100 pontos</div>
                        </div>

                        <div class="achievement ${stats.completedActivities >= 20 ? 'unlocked' : ''}">
                            <span class="achievement-icon">${stats.completedActivities >= 20 ? '👑' : '🔒'}</span>
                            <div class="achievement-title">Expert</div>
                            <div class="achievement-desc">Complete 20 atividades</div>
                        </div>
                    </div>
                </div>

                <div class="progress-section">
                    <h2 class="section-title">📝 Atividade Recente</h2>

                    <div class="recent-activity">
                        ${stats.recentActivity.length > 0 ?
                            stats.recentActivity.map(activity => `
                                <div class="activity-item">
                                    <span class="activity-icon">📝</span>
                                    <div class="activity-content">
                                        <div class="activity-title">Atividade enviada</div>
                                        <div class="activity-time">${new Date(activity.submitted_at).toLocaleDateString('pt-BR')}</div>
                                    </div>
                                </div>
                            `).join('') :
                            '<p style="text-align: center; opacity: 0.7; padding: 20px;">Nenhuma atividade recente</p>'
                        }
                    </div>
                </div>

                <div class="next-goal">
                    <div class="goal-title">🎯 Próxima Meta</div>
                    <div class="goal-progress">
                        ${stats.completedActivities < 5 ?
                            `Complete mais ${5 - stats.completedActivities} atividade(s) para desbloquear a conquista "Em Crescimento"` :
                            stats.completedActivities < 10 ?
                            `Complete mais ${10 - stats.completedActivities} atividade(s) para se tornar "Dedicado"` :
                            stats.completedActivities < 20 ?
                            `Complete mais ${20 - stats.completedActivities} atividade(s) para se tornar "Expert"` :
                            'Parabéns! Você completou todas as metas principais! 🎉'
                        }
                    </div>
                </div>
            </div>
        </body>
        </html>
        `;
    }

    /**
     * 🔄 Algoritmos Básicos
     */
    static getBasicAlgorithmsHTML() {
        return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Algoritmos Básicos</title>
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: #fff;
                    line-height: 1.6;
                    overflow-x: hidden;
                }
                .header {
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(20px);
                    padding: 30px;
                    text-align: center;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
                }
                .title {
                    font-size: 2.5rem;
                    font-weight: 700;
                    margin-bottom: 10px;
                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }
                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 20px;
                }
                .algorithm-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
                    gap: 20px;
                    margin: 20px 0;
                }
                .algorithm-card {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 15px;
                    padding: 25px;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    transition: all 0.3s ease;
                }
                .algorithm-card:hover {
                    transform: translateY(-5px);
                    background: rgba(255, 255, 255, 0.15);
                    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
                }
                .algorithm-title {
                    font-size: 1.4rem;
                    font-weight: 600;
                    margin-bottom: 15px;
                    color: #ffa726;
                }
                .code-block {
                    background: rgba(0, 0, 0, 0.3);
                    border-radius: 8px;
                    padding: 15px;
                    margin: 15px 0;
                    font-family: 'Courier New', monospace;
                    overflow-x: auto;
                    border-left: 4px solid #ffa726;
                }
                .complexity-badge {
                    display: inline-block;
                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                    padding: 5px 12px;
                    border-radius: 20px;
                    font-size: 0.8rem;
                    font-weight: 600;
                    margin-top: 10px;
                }
                .step-list {
                    list-style: none;
                    padding: 0;
                }
                .step-list li {
                    background: rgba(255, 255, 255, 0.05);
                    margin: 8px 0;
                    padding: 10px 15px;
                    border-radius: 8px;
                    border-left: 3px solid #ffa726;
                }
                .step-list li::before {
                    content: "→ ";
                    color: #ffa726;
                    font-weight: bold;
                }
                .interactive-section {
                    background: rgba(255, 255, 255, 0.05);
                    border-radius: 15px;
                    padding: 25px;
                    margin: 30px 0;
                }
                .btn {
                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                    color: white;
                    border: none;
                    padding: 12px 24px;
                    border-radius: 25px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    margin: 5px;
                }
                .btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
                }
                #output {
                    background: rgba(0, 0, 0, 0.3);
                    border-radius: 8px;
                    padding: 15px;
                    margin-top: 15px;
                    min-height: 100px;
                    font-family: 'Courier New', monospace;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                }
            </style>
        </head>
        <body>
            <div class="header">
                <h1 class="title">🔄 Algoritmos Básicos</h1>
                <p>Fundamentos essenciais da programação</p>
            </div>

            <div class="container">
                <div class="algorithm-grid">
                    <div class="algorithm-card">
                        <h3 class="algorithm-title">🔍 Busca Linear</h3>
                        <p>Percorre o array elemento por elemento até encontrar o valor desejado.</p>

                        <div class="code-block">
function buscaLinear(array, valor) {
    for (let i = 0; i < array.length; i++) {
        if (array[i] === valor) {
            return i; // Índice encontrado
        }
    }
    return -1; // Não encontrado
}</div>

                        <ul class="step-list">
                            <li>Começar do primeiro elemento</li>
                            <li>Comparar com o valor procurado</li>
                            <li>Se encontrar, retornar o índice</li>
                            <li>Senão, avançar para o próximo</li>
                            <li>Repetir até encontrar ou terminar</li>
                        </ul>

                        <div class="complexity-badge">Complexidade: O(n)</div>
                    </div>

                    <div class="algorithm-card">
                        <h3 class="algorithm-title">🎯 Busca Binária</h3>
                        <p>Algoritmo eficiente para arrays ordenados, dividindo o espaço de busca pela metade.</p>

                        <div class="code-block">
function buscaBinaria(array, valor) {
    let inicio = 0;
    let fim = array.length - 1;

    while (inicio <= fim) {
        let meio = Math.floor((inicio + fim) / 2);

        if (array[meio] === valor) {
            return meio;
        } else if (array[meio] < valor) {
            inicio = meio + 1;
        } else {
            fim = meio - 1;
        }
    }
    return -1;
}</div>

                        <ul class="step-list">
                            <li>Definir início e fim do array</li>
                            <li>Calcular elemento do meio</li>
                            <li>Comparar com valor procurado</li>
                            <li>Descartar metade irrelevante</li>
                            <li>Repetir até encontrar</li>
                        </ul>

                        <div class="complexity-badge">Complexidade: O(log n)</div>
                    </div>

                    <div class="algorithm-card">
                        <h3 class="algorithm-title">🔄 Bubble Sort</h3>
                        <p>Algoritmo de ordenação simples que compara elementos adjacentes.</p>

                        <div class="code-block">
function bubbleSort(array) {
    const arr = [...array]; // Cópia

    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                // Trocar elementos
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            }
        }
    }
    return arr;
}</div>

                        <ul class="step-list">
                            <li>Comparar elementos adjacentes</li>
                            <li>Trocar se estão fora de ordem</li>
                            <li>Repetir até sem trocas</li>
                            <li>Elementos maiores "borbulham"</li>
                        </ul>

                        <div class="complexity-badge">Complexidade: O(n²)</div>
                    </div>

                    <div class="algorithm-card">
                        <h3 class="algorithm-title">⚡ Selection Sort</h3>
                        <p>Encontra o menor elemento e o coloca na posição correta.</p>

                        <div class="code-block">
function selectionSort(array) {
    const arr = [...array];

    for (let i = 0; i < arr.length; i++) {
        let menorIndice = i;

        for (let j = i + 1; j < arr.length; j++) {
            if (arr[j] < arr[menorIndice]) {
                menorIndice = j;
            }
        }

        [arr[i], arr[menorIndice]] = [arr[menorIndice], arr[i]];
    }
    return arr;
}</div>

                        <ul class="step-list">
                            <li>Encontrar o menor elemento</li>
                            <li>Trocar com o primeiro elemento</li>
                            <li>Repetir para o resto do array</li>
                            <li>Construir array ordenado gradualmente</li>
                        </ul>

                        <div class="complexity-badge">Complexidade: O(n²)</div>
                    </div>

                    <div class="algorithm-card">
                        <h3 class="algorithm-title">🔧 Insertion Sort</h3>
                        <p>Constrói o array ordenado inserindo um elemento por vez na posição correta.</p>

                        <div class="code-block">
function insertionSort(array) {
    const arr = [...array];

    for (let i = 1; i < arr.length; i++) {
        let chave = arr[i];
        let j = i - 1;

        while (j >= 0 && arr[j] > chave) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = chave;
    }
    return arr;
}</div>

                        <ul class="step-list">
                            <li>Começar do segundo elemento</li>
                            <li>Comparar com elementos anteriores</li>
                            <li>Mover elementos maiores para direita</li>
                            <li>Inserir na posição correta</li>
                        </ul>

                        <div class="complexity-badge">Complexidade: O(n²)</div>
                    </div>

                    <div class="algorithm-card">
                        <h3 class="algorithm-title">🚀 Quick Sort</h3>
                        <p>Algoritmo divide-e-conquista muito eficiente na prática.</p>

                        <div class="code-block">
function quickSort(array) {
    if (array.length <= 1) return array;

    const pivot = array[array.length - 1];
    const menores = [];
    const maiores = [];

    for (let i = 0; i < array.length - 1; i++) {
        if (array[i] < pivot) {
            menores.push(array[i]);
        } else {
            maiores.push(array[i]);
        }
    }

    return [...quickSort(menores), pivot, ...quickSort(maiores)];
}</div>

                        <ul class="step-list">
                            <li>Escolher um elemento pivô</li>
                            <li>Particionar em menores e maiores</li>
                            <li>Aplicar recursivamente</li>
                            <li>Combinar resultados</li>
                        </ul>

                        <div class="complexity-badge">Complexidade: O(n log n)</div>
                    </div>
                </div>

                <div class="interactive-section">
                    <h3>🎮 Testador Interativo de Algoritmos</h3>
                    <p>Teste os algoritmos com seus próprios dados!</p>

                    <div style="margin: 20px 0;">
                        <input type="text" id="arrayInput" placeholder="Digite números separados por vírgula (ex: 64,34,25,12,22,11)"
                               style="width: 60%; padding: 10px; border-radius: 5px; border: none; margin-right: 10px;">
                        <input type="number" id="searchValue" placeholder="Buscar valor"
                               style="width: 20%; padding: 10px; border-radius: 5px; border: none;">
                    </div>

                    <div>
                        <button class="btn" onclick="testarBubbleSort()">Bubble Sort</button>
                        <button class="btn" onclick="testarSelectionSort()">Selection Sort</button>
                        <button class="btn" onclick="testarInsertionSort()">Insertion Sort</button>
                        <button class="btn" onclick="testarQuickSort()">Quick Sort</button>
                        <button class="btn" onclick="testarBuscaLinear()">Busca Linear</button>
                        <button class="btn" onclick="testarBuscaBinaria()">Busca Binária</button>
                    </div>

                    <div id="output"></div>
                </div>
            </div>

            <script>
                function getArray() {
                    const input = document.getElementById('arrayInput').value;
                    if (!input) return [64, 34, 25, 12, 22, 11, 90];
                    return input.split(',').map(num => parseInt(num.trim())).filter(num => !isNaN(num));
                }

                function exibirResultado(algoritmo, arrayOriginal, resultado, tempo) {
                    const output = document.getElementById('output');
                    output.innerHTML = \`
                        <h4>🔍 Resultado do \${algoritmo}</h4>
                        <p><strong>Array original:</strong> [\${arrayOriginal.join(', ')}]</p>
                        <p><strong>Resultado:</strong> \${Array.isArray(resultado) ? '[\' + resultado.join(', ') + ']' : resultado}</p>
                        <p><strong>Tempo de execução:</strong> \${tempo}ms</p>
                    \`;
                }

                function testarBubbleSort() {
                    const array = getArray();
                    const inicio = performance.now();
                    const resultado = bubbleSort(array);
                    const fim = performance.now();
                    exibirResultado('Bubble Sort', array, resultado, (fim - inicio).toFixed(4));
                }

                function testarSelectionSort() {
                    const array = getArray();
                    const inicio = performance.now();
                    const resultado = selectionSort(array);
                    const fim = performance.now();
                    exibirResultado('Selection Sort', array, resultado, (fim - inicio).toFixed(4));
                }

                function testarInsertionSort() {
                    const array = getArray();
                    const inicio = performance.now();
                    const resultado = insertionSort(array);
                    const fim = performance.now();
                    exibirResultado('Insertion Sort', array, resultado, (fim - inicio).toFixed(4));
                }

                function testarQuickSort() {
                    const array = getArray();
                    const inicio = performance.now();
                    const resultado = quickSort(array);
                    const fim = performance.now();
                    exibirResultado('Quick Sort', array, resultado, (fim - inicio).toFixed(4));
                }

                function testarBuscaLinear() {
                    const array = getArray();
                    const valor = parseInt(document.getElementById('searchValue').value);
                    if (isNaN(valor)) {
                        alert('Digite um valor para buscar!');
                        return;
                    }
                    const inicio = performance.now();
                    const resultado = buscaLinear(array, valor);
                    const fim = performance.now();
                    const mensagem = resultado === -1 ? 'Não encontrado' : \`Encontrado no índice \${resultado}\`;
                    exibirResultado('Busca Linear', array, mensagem, (fim - inicio).toFixed(4));
                }

                function testarBuscaBinaria() {
                    const array = getArray().sort((a, b) => a - b);
                    const valor = parseInt(document.getElementById('searchValue').value);
                    if (isNaN(valor)) {
                        alert('Digite um valor para buscar!');
                        return;
                    }
                    const inicio = performance.now();
                    const resultado = buscaBinaria(array, valor);
                    const fim = performance.now();
                    const mensagem = resultado === -1 ? 'Não encontrado' : \`Encontrado no índice \${resultado}\`;
                    exibirResultado('Busca Binária (array ordenado)', array, mensagem, (fim - inicio).toFixed(4));
                }

                // Implementações dos algoritmos (mesmo código das demonstrações acima)
                function bubbleSort(array) {
                    const arr = [...array];
                    for (let i = 0; i < arr.length; i++) {
                        for (let j = 0; j < arr.length - i - 1; j++) {
                            if (arr[j] > arr[j + 1]) {
                                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                            }
                        }
                    }
                    return arr;
                }

                function selectionSort(array) {
                    const arr = [...array];
                    for (let i = 0; i < arr.length; i++) {
                        let menorIndice = i;
                        for (let j = i + 1; j < arr.length; j++) {
                            if (arr[j] < arr[menorIndice]) {
                                menorIndice = j;
                            }
                        }
                        [arr[i], arr[menorIndice]] = [arr[menorIndice], arr[i]];
                    }
                    return arr;
                }

                function insertionSort(array) {
                    const arr = [...array];
                    for (let i = 1; i < arr.length; i++) {
                        let chave = arr[i];
                        let j = i - 1;
                        while (j >= 0 && arr[j] > chave) {
                            arr[j + 1] = arr[j];
                            j--;
                        }
                        arr[j + 1] = chave;
                    }
                    return arr;
                }

                function quickSort(array) {
                    if (array.length <= 1) return array;
                    const pivot = array[array.length - 1];
                    const menores = [];
                    const maiores = [];
                    for (let i = 0; i < array.length - 1; i++) {
                        if (array[i] < pivot) {
                            menores.push(array[i]);
                        } else {
                            maiores.push(array[i]);
                        }
                    }
                    return [...quickSort(menores), pivot, ...quickSort(maiores)];
                }

                function buscaLinear(array, valor) {
                    for (let i = 0; i < array.length; i++) {
                        if (array[i] === valor) {
                            return i;
                        }
                    }
                    return -1;
                }

                function buscaBinaria(array, valor) {
                    let inicio = 0;
                    let fim = array.length - 1;
                    while (inicio <= fim) {
                        let meio = Math.floor((inicio + fim) / 2);
                        if (array[meio] === valor) {
                            return meio;
                        } else if (array[meio] < valor) {
                            inicio = meio + 1;
                        } else {
                            fim = meio - 1;
                        }
                    }
                    return -1;
                }
            </script>
        </body>
        </html>
        `;
    }

    /**
     * 📈 Complexidade Avançada
     */
    static getAdvancedComplexityHTML() {
        return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Complexidade Avançada</title>
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: #fff;
                    line-height: 1.6;
                }
                .header {
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(20px);
                    padding: 30px;
                    text-align: center;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
                }
                .title {
                    font-size: 2.5rem;
                    font-weight: 700;
                    margin-bottom: 10px;
                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }
                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 20px;
                }
                .tabs {
                    display: flex;
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 10px;
                    margin-bottom: 30px;
                    overflow: hidden;
                }
                .tab {
                    flex: 1;
                    padding: 15px 20px;
                    background: transparent;
                    color: #fff;
                    border: none;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    font-weight: 600;
                }
                .tab.active {
                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                }
                .tab-content {
                    background: rgba(255, 255, 255, 0.05);
                    border-radius: 15px;
                    padding: 30px;
                    min-height: 500px;
                }
                .tab-panel {
                    display: none;
                }
                .tab-panel.active {
                    display: block;
                }
                .complexity-comparison {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 20px;
                    margin: 20px 0;
                }
                .complexity-card {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 15px;
                    padding: 20px;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    transition: all 0.3s ease;
                }
                .complexity-card:hover {
                    transform: translateY(-5px);
                    background: rgba(255, 255, 255, 0.15);
                    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
                }
                .complexity-title {
                    font-size: 1.4rem;
                    font-weight: 600;
                    margin-bottom: 15px;
                    color: #ffa726;
                }
                .code-block {
                    background: rgba(0, 0, 0, 0.3);
                    border-radius: 8px;
                    padding: 15px;
                    margin: 15px 0;
                    font-family: 'Courier New', monospace;
                    overflow-x: auto;
                    border-left: 4px solid #ffa726;
                }
                .analysis-section {
                    background: rgba(255, 255, 255, 0.05);
                    border-radius: 10px;
                    padding: 20px;
                    margin: 20px 0;
                }
                .graph-container {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 10px;
                    padding: 20px;
                    margin: 20px 0;
                    text-align: center;
                }
                .benchmark-tool {
                    background: rgba(255, 255, 255, 0.05);
                    border-radius: 15px;
                    padding: 25px;
                    margin: 30px 0;
                }
                .btn {
                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                    color: white;
                    border: none;
                    padding: 12px 24px;
                    border-radius: 25px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    margin: 5px;
                }
                .btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
                }
                .benchmark-results {
                    background: rgba(0, 0, 0, 0.3);
                    border-radius: 8px;
                    padding: 15px;
                    margin-top: 15px;
                    font-family: 'Courier New', monospace;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin: 20px 0;
                }
                th, td {
                    padding: 12px;
                    text-align: left;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
                }
                th {
                    background: rgba(255, 255, 255, 0.1);
                    font-weight: 600;
                    color: #ffa726;
                }
            </style>
        </head>
        <body>
            <div class="header">
                <h1 class="title">📈 Complexidade Avançada</h1>
                <p>Análise profunda de algoritmos e estruturas de dados</p>
            </div>

            <div class="container">
                <div class="tabs">
                    <button class="tab active" onclick="showTab('space-complexity')">Complexidade de Espaço</button>
                    <button class="tab" onclick="showTab('amortized')">Análise Amortizada</button>
                    <button class="tab" onclick="showTab('divide-conquer')">Dividir e Conquistar</button>
                    <button class="tab" onclick="showTab('dynamic-programming')">Programação Dinâmica</button>
                    <button class="tab" onclick="showTab('benchmarks')">Benchmarks</button>
                </div>

                <div class="tab-content">
                    <div id="space-complexity" class="tab-panel active">
                        <h2>💾 Complexidade de Espaço</h2>
                        <p>A complexidade de espaço mede a quantidade de memória que um algoritmo utiliza.</p>

                        <div class="complexity-comparison">
                            <div class="complexity-card">
                                <h3 class="complexity-title">O(1) - Espaço Constante</h3>
                                <p>Algoritmo usa quantidade fixa de memória, independente do tamanho da entrada.</p>

                                <div class="code-block">
function encontrarMaximo(array) {
    let max = array[0]; // O(1) espaço
    for (let i = 1; i < array.length; i++) {
        if (array[i] > max) {
            max = array[i];
        }
    }
    return max;
}</div>

                                <div class="analysis-section">
                                    <strong>Análise:</strong> Usa apenas uma variável extra (max), independente do tamanho do array.
                                </div>
                            </div>

                            <div class="complexity-card">
                                <h3 class="complexity-title">O(n) - Espaço Linear</h3>
                                <p>Memória cresce proporcionalmente ao tamanho da entrada.</p>

                                <div class="code-block">
function criarCopia(array) {
    let copia = []; // O(n) espaço
    for (let i = 0; i < array.length; i++) {
        copia.push(array[i]);
    }
    return copia;
}</div>

                                <div class="analysis-section">
                                    <strong>Análise:</strong> Cria um novo array do mesmo tamanho da entrada.
                                </div>
                            </div>

                            <div class="complexity-card">
                                <h3 class="complexity-title">O(log n) - Espaço Logarítmico</h3>
                                <p>Comum em algoritmos recursivos que dividem o problema.</p>

                                <div class="code-block">
function buscaBinariaRecursiva(array, valor, inicio = 0, fim = array.length - 1) {
    if (inicio > fim) return -1;

    let meio = Math.floor((inicio + fim) / 2);

    if (array[meio] === valor) return meio;

    if (array[meio] > valor) {
        return buscaBinariaRecursiva(array, valor, inicio, meio - 1);
    } else {
        return buscaBinariaRecursiva(array, valor, meio + 1, fim);
    }
}</div>

                                <div class="analysis-section">
                                    <strong>Análise:</strong> Cada chamada recursiva adiciona um frame na pilha. Máximo log(n) chamadas.
                                </div>
                            </div>
                        </div>

                        <div class="graph-container">
                            <h3>📊 Comparação Visual de Complexidade de Espaço</h3>
                            <table>
                                <thead>
                                    <tr>
                                        <th>Tamanho da Entrada (n)</th>
                                        <th>O(1)</th>
                                        <th>O(log n)</th>
                                        <th>O(n)</th>
                                        <th>O(n²)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr><td>10</td><td>1</td><td>3</td><td>10</td><td>100</td></tr>
                                    <tr><td>100</td><td>1</td><td>7</td><td>100</td><td>10,000</td></tr>
                                    <tr><td>1,000</td><td>1</td><td>10</td><td>1,000</td><td>1,000,000</td></tr>
                                    <tr><td>10,000</td><td>1</td><td>13</td><td>10,000</td><td>100,000,000</td></tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div id="amortized" class="tab-panel">
                        <h2>⚡ Análise Amortizada</h2>
                        <p>Técnica para analisar o custo médio de operações em sequências de operações.</p>

                        <div class="complexity-card">
                            <h3 class="complexity-title">Dynamic Array (Vector)</h3>
                            <p>Exemplo clássico de análise amortizada com operação de inserção.</p>

                            <div class="code-block">
class DynamicArray {
    constructor() {
        this.capacity = 1;
        this.size = 0;
        this.data = new Array(this.capacity);
    }

    push(element) {
        // Se array está cheio, dobrar capacidade
        if (this.size === this.capacity) {
            this.resize();
        }

        this.data[this.size] = element;
        this.size++;
    }

    resize() {
        this.capacity *= 2;
        const newData = new Array(this.capacity);

        // Copiar elementos existentes - O(n)
        for (let i = 0; i < this.size; i++) {
            newData[i] = this.data[i];
        }

        this.data = newData;
    }
}</div>

            <div class="analysis-section">
                <strong>Análise Amortizada:</strong>
                <ul style="margin-left: 20px; margin-top: 10px;">
                    <li>• Pior caso de uma inserção: O(n) (quando precisa redimensionar)</li>
                    <li>• Maioria das inserções: O(1)</li>
                    <li>• Custo amortizado: O(1) por inserção</li>
                    <li>• Redimensionamento acontece em potências de 2</li>
                </ul>
            </div>
        </div>
                    </div>

                    <div id="divide-conquer" class="tab-panel">
                        <h2>🔄 Dividir e Conquistar</h2>
                        <p>Paradigma que resolve problemas dividindo em subproblemas menores.</p>

                        <div class="complexity-comparison">
                            <div class="complexity-card">
                                <h3 class="complexity-title">Merge Sort</h3>
                                <p>Algoritmo de ordenação estável com complexidade O(n log n).</p>

                                <div class="code-block">
function mergeSort(array) {
    if (array.length <= 1) return array;

    const meio = Math.floor(array.length / 2);
    const esquerda = array.slice(0, meio);
    const direita = array.slice(meio);

    return merge(mergeSort(esquerda), mergeSort(direita));
}

function merge(esquerda, direita) {
    const resultado = [];
    let i = 0, j = 0;

    while (i < esquerda.length && j < direita.length) {
        if (esquerda[i] <= direita[j]) {
            resultado.push(esquerda[i++]);
        } else {
            resultado.push(direita[j++]);
        }
    }

    return resultado.concat(esquerda.slice(i)).concat(direita.slice(j));
}</div>

                                <div class="analysis-section">
                                    <strong>Recorrência:</strong> T(n) = 2T(n/2) + O(n)<br>
                                    <strong>Solução:</strong> T(n) = O(n log n)
                                </div>
                            </div>

                            <div class="complexity-card">
                                <h3 class="complexity-title">Maximum Subarray (Kadane)</h3>
                                <p>Encontrar o subarray contíguo com maior soma.</p>

                                <div class="code-block">
function maxSubarrayDivideConquer(array, inicio = 0, fim = array.length - 1) {
    if (inicio === fim) return array[inicio];

    const meio = Math.floor((inicio + fim) / 2);

    const maxEsquerda = maxSubarrayDivideConquer(array, inicio, meio);
    const maxDireita = maxSubarrayDivideConquer(array, meio + 1, fim);
    const maxCruzando = maxSubarrayCruzando(array, inicio, meio, fim);

    return Math.max(maxEsquerda, maxDireita, maxCruzando);
}

function maxSubarrayCruzando(array, inicio, meio, fim) {
    let somaEsquerda = -Infinity;
    let soma = 0;

    for (let i = meio; i >= inicio; i--) {
        soma += array[i];
        somaEsquerda = Math.max(somaEsquerda, soma);
    }

    let somaDireita = -Infinity;
    soma = 0;

    for (let i = meio + 1; i <= fim; i++) {
        soma += array[i];
        somaDireita = Math.max(somaDireita, soma);
    }

    return somaEsquerda + somaDireita;
}</div>

                                <div class="analysis-section">
                                    <strong>Complexidade:</strong> O(n log n)<br>
                                    <strong>Nota:</strong> Existe solução O(n) com programação dinâmica
                                </div>
                            </div>
                        </div>
                    </div>

                    <div id="dynamic-programming" class="tab-panel">
                        <h2>🧩 Programação Dinâmica</h2>
                        <p>Técnica para resolver problemas complexos quebrando em subproblemas sobrepostos.</p>

                        <div class="complexity-comparison">
                            <div class="complexity-card">
                                <h3 class="complexity-title">Fibonacci - Memoização</h3>
                                <p>Comparação entre abordagem ingênua e otimizada.</p>

                                <div class="code-block">
// Abordagem ingênua - O(2^n)
function fibonacciNaive(n) {
    if (n <= 1) return n;
    return fibonacciNaive(n - 1) + fibonacciNaive(n - 2);
}

// Com memoização - O(n)
function fibonacci(n, memo = {}) {
    if (n in memo) return memo[n];
    if (n <= 1) return n;

    memo[n] = fibonacci(n - 1, memo) + fibonacci(n - 2, memo);
    return memo[n];
}

// Bottom-up - O(n) tempo, O(1) espaço
function fibonacciOptimized(n) {
    if (n <= 1) return n;

    let a = 0, b = 1;
    for (let i = 2; i <= n; i++) {
        [a, b] = [b, a + b];
    }
    return b;
}</div>

                                <div class="analysis-section">
                                    <strong>Comparação de Performance:</strong><br>
                                    • Ingênuo: fibonacci(40) = ~1.6 bilhões de operações<br>
                                    • Memoizado: fibonacci(40) = ~80 operações<br>
                                    • Otimizado: fibonacci(40) = ~40 operações
                                </div>
                            </div>

                            <div class="complexity-card">
                                <h3 class="complexity-title">Problema da Mochila 0/1</h3>
                                <p>Maximizar valor respeitando capacidade da mochila.</p>

                                <div class="code-block">
function knapsack(itens, capacidade) {
    const n = itens.length;
    const dp = Array(n + 1).fill().map(() => Array(capacidade + 1).fill(0));

    for (let i = 1; i <= n; i++) {
        const { peso, valor } = itens[i - 1];

        for (let w = 1; w <= capacidade; w++) {
            if (peso <= w) {
                // Escolher o máximo entre incluir ou não o item
                dp[i][w] = Math.max(
                    dp[i - 1][w],                    // Não incluir
                    dp[i - 1][w - peso] + valor      // Incluir
                );
            } else {
                dp[i][w] = dp[i - 1][w];           // Não cabe
            }
        }
    }

    return dp[n][capacidade];
}</div>

                                <div class="analysis-section">
                                    <strong>Complexidade:</strong><br>
                                    • Tempo: O(n × capacidade)<br>
                                    • Espaço: O(n × capacidade)<br>
                                    • Pode ser otimizado para O(capacidade) espaço
                                </div>
                            </div>
                        </div>
                    </div>

                    <div id="benchmarks" class="tab-panel">
                        <h2>🏁 Ferramenta de Benchmarks</h2>
                        <p>Compare a performance real de diferentes algoritmos.</p>

                        <div class="benchmark-tool">
                            <h3>⏱️ Comparador de Algoritmos de Ordenação</h3>

                            <div style="margin: 20px 0;">
                                <label>Tamanho do array: </label>
                                <select id="arraySize">
                                    <option value="100">100 elementos</option>
                                    <option value="500">500 elementos</option>
                                    <option value="1000" selected>1000 elementos</option>
                                    <option value="5000">5000 elementos</option>
                                    <option value="10000">10000 elementos</option>
                                </select>

                                <label style="margin-left: 20px;">Tipo de dados: </label>
                                <select id="dataType">
                                    <option value="random">Aleatórios</option>
                                    <option value="sorted">Já ordenados</option>
                                    <option value="reverse">Ordem reversa</option>
                                    <option value="duplicate">Com duplicatas</option>
                                </select>
                            </div>

                            <div>
                                <button class="btn" onclick="executarBenchmark()">🚀 Executar Benchmark</button>
                                <button class="btn" onclick="limparResultados()">🧹 Limpar</button>
                            </div>

                            <div id="benchmarkResults" class="benchmark-results"></div>
                        </div>
                    </div>
                </div>
            </div>

            <script>
                function showTab(tabId) {
                    // Esconder todos os painéis
                    document.querySelectorAll('.tab-panel').forEach(panel => {
                        panel.classList.remove('active');
                    });

                    // Remover classe active de todas as abas
                    document.querySelectorAll('.tab').forEach(tab => {
                        tab.classList.remove('active');
                    });

                    // Mostrar painel selecionado
                    document.getElementById(tabId).classList.add('active');

                    // Adicionar classe active à aba clicada
                    event.target.classList.add('active');
                }

                function gerarArray(tamanho, tipo) {
                    let array = [];

                    switch (tipo) {
                        case 'random':
                            for (let i = 0; i < tamanho; i++) {
                                array.push(Math.floor(Math.random() * 1000));
                            }
                            break;
                        case 'sorted':
                            for (let i = 0; i < tamanho; i++) {
                                array.push(i);
                            }
                            break;
                        case 'reverse':
                            for (let i = tamanho; i > 0; i--) {
                                array.push(i);
                            }
                            break;
                        case 'duplicate':
                            for (let i = 0; i < tamanho; i++) {
                                array.push(Math.floor(Math.random() * 10));
                            }
                            break;
                    }

                    return array;
                }

                function executarBenchmark() {
                    const tamanho = parseInt(document.getElementById('arraySize').value);
                    const tipo = document.getElementById('dataType').value;
                    const resultados = document.getElementById('benchmarkResults');

                    resultados.innerHTML = '<h4>⏳ Executando benchmarks...</h4>';

                    setTimeout(() => {
                        const array = gerarArray(tamanho, tipo);
                        const algoritmos = [
                            { nome: 'Bubble Sort', func: bubbleSort },
                            { nome: 'Selection Sort', func: selectionSort },
                            { nome: 'Insertion Sort', func: insertionSort },
                            { nome: 'Merge Sort', func: mergeSort },
                            { nome: 'Quick Sort', func: quickSort }
                        ];

                        let html = \`
                            <h4>📊 Resultados do Benchmark</h4>
                            <p><strong>Tamanho:</strong> \${tamanho} elementos</p>
                            <p><strong>Tipo:</strong> \${tipo}</p>
                            <table style="width: 100%; margin-top: 15px;">
                                <thead>
                                    <tr>
                                        <th>Algoritmo</th>
                                        <th>Tempo (ms)</th>
                                        <th>Complexidade</th>
                                        <th>Performance</th>
                                    </tr>
                                </thead>
                                <tbody>
                        \`;

                        const tempos = [];

                        algoritmos.forEach(algoritmo => {
                            const arrayTeste = [...array];
                            const inicio = performance.now();
                            algoritmo.func(arrayTeste);
                            const fim = performance.now();
                            const tempo = (fim - inicio).toFixed(2);

                            tempos.push({ nome: algoritmo.nome, tempo: parseFloat(tempo) });
                        });

                        // Ordenar por tempo
                        tempos.sort((a, b) => a.tempo - b.tempo);
                        const tempoMinimo = tempos[0].tempo;

                        const complexidades = {
                            'Bubble Sort': 'O(n²)',
                            'Selection Sort': 'O(n²)',
                            'Insertion Sort': 'O(n²)',
                            'Merge Sort': 'O(n log n)',
                            'Quick Sort': 'O(n log n)'
                        };

                        tempos.forEach((resultado, index) => {
                            const relativo = (resultado.tempo / tempoMinimo).toFixed(1);
                            const performance = index === 0 ? '🥇 Melhor' : \`\${relativo}x mais lento\`;
                            const cor = index === 0 ? '#4caf50' : index === 1 ? '#ff9800' : '#f44336';

                            html += \`
                                <tr style="background: rgba(255,255,255,0.05);">
                                    <td>\${resultado.nome}</td>
                                    <td style="color: \${cor}; font-weight: bold;">\${resultado.tempo}</td>
                                    <td>\${complexidades[resultado.nome]}</td>
                                    <td>\${performance}</td>
                                </tr>
                            \`;
                        });

                        html += '</tbody></table>';
                        resultados.innerHTML = html;
                    }, 100);
                }

                function limparResultados() {
                    document.getElementById('benchmarkResults').innerHTML = '';
                }

                // Implementações dos algoritmos
                function bubbleSort(array) {
                    const arr = [...array];
                    for (let i = 0; i < arr.length; i++) {
                        for (let j = 0; j < arr.length - i - 1; j++) {
                            if (arr[j] > arr[j + 1]) {
                                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                            }
                        }
                    }
                    return arr;
                }

                function selectionSort(array) {
                    const arr = [...array];
                    for (let i = 0; i < arr.length; i++) {
                        let menorIndice = i;
                        for (let j = i + 1; j < arr.length; j++) {
                            if (arr[j] < arr[menorIndice]) {
                                menorIndice = j;
                            }
                        }
                        [arr[i], arr[menorIndice]] = [arr[menorIndice], arr[i]];
                    }
                    return arr;
                }

                function insertionSort(array) {
                    const arr = [...array];
                    for (let i = 1; i < arr.length; i++) {
                        let chave = arr[i];
                        let j = i - 1;
                        while (j >= 0 && arr[j] > chave) {
                            arr[j + 1] = arr[j];
                            j--;
                        }
                        arr[j + 1] = chave;
                    }
                    return arr;
                }

                function mergeSort(array) {
                    if (array.length <= 1) return array;
                    const meio = Math.floor(array.length / 2);
                    const esquerda = array.slice(0, meio);
                    const direita = array.slice(meio);
                    return merge(mergeSort(esquerda), mergeSort(direita));
                }

                function merge(esquerda, direita) {
                    const resultado = [];
                    let i = 0, j = 0;
                    while (i < esquerda.length && j < direita.length) {
                        if (esquerda[i] <= direita[j]) {
                            resultado.push(esquerda[i++]);
                        } else {
                            resultado.push(direita[j++]);
                        }
                    }
                    return resultado.concat(esquerda.slice(i)).concat(direita.slice(j));
                }

                function quickSort(array) {
                    if (array.length <= 1) return array;
                    const pivot = array[array.length - 1];
                    const menores = [];
                    const maiores = [];
                    for (let i = 0; i < array.length - 1; i++) {
                        if (array[i] < pivot) {
                            menores.push(array[i]);
                        } else {
                            maiores.push(array[i]);
                        }
                    }
                    return [...quickSort(menores), pivot, ...quickSort(maiores)];
                }
            </script>
        </body>
        </html>
        `;
    }

    /**
     * 🎯 Exemplos Práticos
     */
    static getPracticalExamplesHTML() {
        return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Exemplos Práticos</title>
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: #fff;
                    line-height: 1.6;
                }
                .header {
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(20px);
                    padding: 30px;
                    text-align: center;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
                }
                .title {
                    font-size: 2.5rem;
                    font-weight: 700;
                    margin-bottom: 10px;
                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }
                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 20px;
                }
                .scenarios-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
                    gap: 25px;
                    margin: 30px 0;
                }
                .scenario-card {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 15px;
                    padding: 25px;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    transition: all 0.3s ease;
                }
                .scenario-card:hover {
                    transform: translateY(-5px);
                    background: rgba(255, 255, 255, 0.15);
                    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
                }
                .scenario-title {
                    font-size: 1.4rem;
                    font-weight: 600;
                    margin-bottom: 15px;
                    color: #ffa726;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }
                .problem-section {
                    background: rgba(255, 67, 54, 0.1);
                    border-left: 4px solid #ff4336;
                    padding: 15px;
                    margin: 15px 0;
                    border-radius: 5px;
                }
                .solution-section {
                    background: rgba(76, 175, 80, 0.1);
                    border-left: 4px solid #4caf50;
                    padding: 15px;
                    margin: 15px 0;
                    border-radius: 5px;
                }
                .code-block {
                    background: rgba(0, 0, 0, 0.3);
                    border-radius: 8px;
                    padding: 15px;
                    margin: 15px 0;
                    font-family: 'Courier New', monospace;
                    overflow-x: auto;
                    border-left: 4px solid #ffa726;
                }
                .complexity-info {
                    background: rgba(33, 150, 243, 0.1);
                    border-left: 4px solid #2196f3;
                    padding: 15px;
                    margin: 15px 0;
                    border-radius: 5px;
                }
                .demo-section {
                    background: rgba(255, 255, 255, 0.05);
                    border-radius: 15px;
                    padding: 25px;
                    margin: 30px 0;
                }
                .btn {
                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                    color: white;
                    border: none;
                    padding: 12px 24px;
                    border-radius: 25px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    margin: 5px;
                }
                .btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
                }
                .input-group {
                    margin: 15px 0;
                    display: flex;
                    gap: 10px;
                    flex-wrap: wrap;
                }
                .input-group input, .input-group select {
                    padding: 10px;
                    border-radius: 5px;
                    border: 1px solid rgba(255, 255, 255, 0.3);
                    background: rgba(255, 255, 255, 0.1);
                    color: #fff;
                    flex: 1;
                    min-width: 200px;
                }
                .input-group input::placeholder {
                    color: rgba(255, 255, 255, 0.6);
                }
                .result-display {
                    background: rgba(0, 0, 0, 0.3);
                    border-radius: 8px;
                    padding: 15px;
                    margin-top: 15px;
                    font-family: 'Courier New', monospace;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    min-height: 100px;
                }
                .tabs {
                    display: flex;
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 10px;
                    margin-bottom: 30px;
                    overflow: hidden;
                }
                .tab {
                    flex: 1;
                    padding: 15px 20px;
                    background: transparent;
                    color: #fff;
                    border: none;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    font-weight: 600;
                }
                .tab.active {
                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                }
                .tab-content {
                    background: rgba(255, 255, 255, 0.05);
                    border-radius: 15px;
                    padding: 30px;
                    min-height: 500px;
                }
                .tab-panel {
                    display: none;
                }
                .tab-panel.active {
                    display: block;
                }
            </style>
        </head>
        <body>
            <div class="header">
                <h1 class="title">🎯 Exemplos Práticos</h1>
                <p>Algoritmos aplicados em situações do mundo real</p>
            </div>

            <div class="container">
                <div class="tabs">
                    <button class="tab active" onclick="showTab('ecommerce')">🛒 E-commerce</button>
                    <button class="tab" onclick="showTab('social-media')">📱 Redes Sociais</button>
                    <button class="tab" onclick="showTab('navigation')">🗺️ Navegação</button>
                    <button class="tab" onclick="showTab('finance')">💰 Finanças</button>
                    <button class="tab" onclick="showTab('gaming')">🎮 Jogos</button>
                </div>

                <div class="tab-content">
                    <div id="ecommerce" class="tab-panel active">
                        <h2>🛒 Problemas de E-commerce</h2>

                        <div class="scenarios-grid">
                            <div class="scenario-card">
                                <h3 class="scenario-title">📦 Sistema de Recomendações</h3>

                                <div class="problem-section">
                                    <strong>Problema:</strong> Uma loja online precisa recomendar produtos para milhões de usuários com base em seu histórico de compras.
                                </div>

                                <div class="solution-section">
                                    <strong>Solução:</strong> Usar algoritmos de filtragem colaborativa com hash tables para acesso rápido.
                                </div>

                                <div class="code-block">
class SistemaRecomendacao {
    constructor() {
        this.usuarioProdutos = new Map(); // O(1) acesso
        this.produtoUsuarios = new Map();
        this.similaridade = new Map();
    }

    adicionarCompra(usuario, produto, rating) {
        // Atualizar estruturas - O(1)
        if (!this.usuarioProdutos.has(usuario)) {
            this.usuarioProdutos.set(usuario, new Map());
        }
        this.usuarioProdutos.get(usuario).set(produto, rating);

        if (!this.produtoUsuarios.has(produto)) {
            this.produtoUsuarios.set(produto, new Map());
        }
        this.produtoUsuarios.get(produto).set(usuario, rating);
    }

    recomendarProdutos(usuario, k = 5) {
        const usuariosCompras = this.usuarioProdutos.get(usuario);
        if (!usuariosCompras) return [];

        const scores = new Map();

        // Para cada produto que o usuário comprou
        for (const [produto, rating] of usuariosCompras) {
            const outrosUsuarios = this.produtoUsuarios.get(produto);

            // Encontrar usuários similares - O(n)
            for (const [outroUsuario, outroRating] of outrosUsuarios) {
                if (outroUsuario === usuario) continue;

                const comprasOutroUsuario = this.usuarioProdutos.get(outroUsuario);

                // Recomendar produtos que o outro usuário gostou
                for (const [outroProduto, outroRatingProduto] of comprasOutroUsuario) {
                    if (!usuariosCompras.has(outroProduto)) {
                        const score = scores.get(outroProduto) || 0;
                        scores.set(outroProduto, score + outroRatingProduto);
                    }
                }
            }
        }

        // Retornar top k produtos - O(n log k)
        return Array.from(scores.entries())
            .sort((a, b) => b[1] - a[1])
            .slice(0, k)
            .map(([produto, score]) => ({ produto, score }));
    }
}</div>

                                <div class="complexity-info">
                                    <strong>Complexidade:</strong><br>
                                    • Adicionar compra: O(1)<br>
                                    • Gerar recomendações: O(n) onde n = número de usuários<br>
                                    • Espaço: O(u × p) onde u = usuários, p = produtos
                                </div>
                            </div>

                            <div class="scenario-card">
                                <h3 class="scenario-title">🔍 Busca de Produtos</h3>

                                <div class="problem-section">
                                    <strong>Problema:</strong> Usuários precisam encontrar produtos rapidamente em um catálogo com milhões de itens.
                                </div>

                                <div class="solution-section">
                                    <strong>Solução:</strong> Implementar busca com Trie (árvore de prefixos) para autocompletar e índices invertidos.
                                </div>

                                <div class="code-block">
class TrieNode {
    constructor() {
        this.children = new Map();
        this.isEndOfWord = false;
        this.produtos = new Set(); // Produtos que contêm esta palavra
    }
}

class BuscadorProdutos {
    constructor() {
        this.root = new TrieNode();
        this.indiceInvertido = new Map(); // palavra -> Set de produtos
    }

    adicionarProduto(id, nome, descricao) {
        const palavras = this.extrairPalavras(nome + ' ' + descricao);

        palavras.forEach(palavra => {
            this.inserirPalavra(palavra, id);

            // Adicionar ao índice invertido
            if (!this.indiceInvertido.has(palavra)) {
                this.indiceInvertido.set(palavra, new Set());
            }
            this.indiceInvertido.get(palavra).add(id);
        });
    }

    inserirPalavra(palavra, produtoId) {
        let node = this.root;

        for (const char of palavra) {
            if (!node.children.has(char)) {
                node.children.set(char, new TrieNode());
            }
            node = node.children.get(char);
            node.produtos.add(produtoId);
        }

        node.isEndOfWord = true;
    }

    autocompletar(prefixo, limite = 10) {
        let node = this.root;

        // Navegar até o nó do prefixo
        for (const char of prefixo) {
            if (!node.children.has(char)) {
                return [];
            }
            node = node.children.get(char);
        }

        // Coletar todas as palavras que começam com o prefixo
        const sugestoes = [];
        this.coletarPalavras(node, prefixo, sugestoes, limite);
        return sugestoes;
    }

    buscarProdutos(query) {
        const palavras = this.extrairPalavras(query);
        if (palavras.length === 0) return [];

        // Interseção de todos os conjuntos de produtos
        let resultado = this.indiceInvertido.get(palavras[0]) || new Set();

        for (let i = 1; i < palavras.length; i++) {
            const produtosPalavra = this.indiceInvertido.get(palavras[i]) || new Set();
            resultado = new Set([...resultado].filter(id => produtosPalavra.has(id)));
        }

        return Array.from(resultado);
    }

    extrairPalavras(texto) {
        return texto.toLowerCase()
            .replace(/[^a-zA-Z0-9\\s]/g, '')
            .split(/\\s+/)
            .filter(palavra => palavra.length > 2);
    }

    coletarPalavras(node, prefixo, sugestoes, limite) {
        if (sugestoes.length >= limite) return;

        if (node.isEndOfWord) {
            sugestoes.push(prefixo);
        }

        for (const [char, childNode] of node.children) {
            this.coletarPalavras(childNode, prefixo + char, sugestoes, limite);
        }
    }
}</div>

                                <div class="complexity-info">
                                    <strong>Complexidade:</strong><br>
                                    • Inserir produto: O(m) onde m = tamanho total do texto<br>
                                    • Autocompletar: O(p + k) onde p = tamanho do prefixo, k = número de sugestões<br>
                                    • Buscar: O(q + r) onde q = tamanho da query, r = produtos encontrados
                                </div>
                            </div>
                        </div>

                        <div class="demo-section">
                            <h3>🧪 Demonstração: Sistema de Busca</h3>
                            <p>Teste o algoritmo de busca de produtos!</p>

                            <div class="input-group">
                                <input type="text" id="productName" placeholder="Nome do produto (ex: Notebook Dell)">
                                <input type="text" id="productDesc" placeholder="Descrição (ex: Computador portátil i7)">
                                <button class="btn" onclick="adicionarProdutoDemo()">Adicionar Produto</button>
                            </div>

                            <div class="input-group">
                                <input type="text" id="searchQuery" placeholder="Buscar produtos...">
                                <button class="btn" onclick="buscarProdutosDemo()">Buscar</button>
                            </div>

                            <div id="searchResults" class="result-display"></div>
                        </div>
                    </div>

                    <div id="social-media" class="tab-panel">
                        <h2>📱 Redes Sociais</h2>

                        <div class="scenarios-grid">
                            <div class="scenario-card">
                                <h3 class="scenario-title">👥 Timeline/Feed</h3>

                                <div class="problem-section">
                                    <strong>Problema:</strong> Gerar timeline personalizada para usuários baseada em posts de amigos, popularidade e relevância.
                                </div>

                                <div class="solution-section">
                                    <strong>Solução:</strong> Usar heap (priority queue) para manter posts ordenados por score de relevância.
                                </div>

                                <div class="code-block">
class Post {
    constructor(id, autorId, conteudo, timestamp, likes = 0, comentarios = 0) {
        this.id = id;
        this.autorId = autorId;
        this.conteudo = conteudo;
        this.timestamp = timestamp;
        this.likes = likes;
        this.comentarios = comentarios;
    }

    calcularScore(usuarioId, grafoAmigos) {
        const agora = Date.now();
        const idadeHoras = (agora - this.timestamp) / (1000 * 60 * 60);

        // Fator de tempo (posts mais recentes têm score maior)
        const fatorTempo = Math.exp(-idadeHoras / 24); // Decai em 24h

        // Fator de engajamento
        const fatorEngajamento = Math.log(1 + this.likes + this.comentarios * 2);

        // Fator de proximidade social
        const distancia = grafoAmigos.distanciaEntre(usuarioId, this.autorId);
        const fatorProximidade = distancia === 1 ? 2 : distancia === 2 ? 1.5 : 1;

        return fatorTempo * fatorEngajamento * fatorProximidade;
    }
}

class GeradorTimeline {
    constructor() {
        this.posts = new Map();
        this.grafoAmigos = new GrafoAmigos();
    }

    gerarTimeline(usuarioId, limite = 20) {
        // Buscar posts dos amigos e amigos de amigos
        const postsRelevantes = [];
        const amigos = this.grafoAmigos.obterAmigos(usuarioId);
        const amigosSegundoGrau = new Set();

        // Adicionar amigos de segundo grau
        amigos.forEach(amigoId => {
            this.grafoAmigos.obterAmigos(amigoId).forEach(amigo2 => {
                if (amigo2 !== usuarioId && !amigos.has(amigo2)) {
                    amigosSegundoGrau.add(amigo2);
                }
            });
        });

        // Coletar posts relevantes
        [...amigos, ...amigosSegundoGrau].forEach(amigoId => {
            const postsDoAmigo = this.obterPostsRecentes(amigoId, 50);
            postsDoAmigo.forEach(post => {
                const score = post.calcularScore(usuarioId, this.grafoAmigos);
                postsRelevantes.push({ post, score });
            });
        });

        // Usar heap para manter apenas os top posts
        const heapPosts = new MaxHeap((a, b) => a.score - b.score);

        postsRelevantes.forEach(({ post, score }) => {
            heapPosts.insert({ post, score });
            if (heapPosts.size() > limite) {
                heapPosts.extractMax(); // Remove o menor score
            }
        });

        // Extrair posts do heap em ordem decrescente
        const timeline = [];
        while (!heapPosts.isEmpty()) {
            timeline.unshift(heapPosts.extractMax().post);
        }

        return timeline;
    }
}</div>

                                <div class="complexity-info">
                                    <strong>Complexidade:</strong><br>
                                    • Gerar timeline: O(p log k) onde p = posts analisados, k = limite<br>
                                    • Espaço: O(k) para manter top k posts
                                </div>
                            </div>

                            <div class="scenario-card">
                                <h3 class="scenario-title">🔍 Busca de Pessoas</h3>

                                <div class="problem-section">
                                    <strong>Problema:</strong> Encontrar pessoas por nome, considerando variações e erros de digitação.
                                </div>

                                <div class="solution-section">
                                    <strong>Solução:</strong> Usar distância de Levenshtein e algoritmos de busca aproximada (fuzzy search).
                                </div>

                                <div class="code-block">
class BuscadorPessoas {
    constructor() {
        this.usuarios = new Map();
        this.indiceNomes = new Map();
    }

    adicionarUsuario(id, nome, nomeCompleto) {
        const usuario = { id, nome, nomeCompleto };
        this.usuarios.set(id, usuario);

        // Indexar variações do nome
        const nomes = [nome, nomeCompleto, ...nomeCompleto.split(' ')];
        nomes.forEach(n => {
            const nomeNorm = this.normalizar(n);
            if (!this.indiceNomes.has(nomeNorm)) {
                this.indiceNomes.set(nomeNorm, []);
            }
            this.indiceNomes.get(nomeNorm).push(id);
        });
    }

    buscarPessoas(query, limite = 10) {
        const queryNorm = this.normalizar(query);
        const candidatos = new Map(); // userId -> score

        // Busca exata primeiro
        for (const [nome, userIds] of this.indiceNomes) {
            if (nome.includes(queryNorm)) {
                const score = nome === queryNorm ? 100 : 80;
                userIds.forEach(userId => {
                    candidatos.set(userId, Math.max(candidatos.get(userId) || 0, score));
                });
            }
        }

        // Se poucos resultados, fazer busca aproximada
        if (candidatos.size < limite) {
            for (const [nome, userIds] of this.indiceNomes) {
                const distancia = this.distanciaLevenshtein(queryNorm, nome);
                const similaridade = 1 - (distancia / Math.max(queryNorm.length, nome.length));

                if (similaridade > 0.6) { // 60% de similaridade mínima
                    const score = Math.floor(similaridade * 60);
                    userIds.forEach(userId => {
                        candidatos.set(userId, Math.max(candidatos.get(userId) || 0, score));
                    });
                }
            }
        }

        // Ordenar e retornar resultados
        return Array.from(candidatos.entries())
            .sort((a, b) => b[1] - a[1])
            .slice(0, limite)
            .map(([userId, score]) => ({
                usuario: this.usuarios.get(userId),
                score
            }));
    }

    distanciaLevenshtein(str1, str2) {
        const matrix = Array(str2.length + 1).fill().map(() =>
            Array(str1.length + 1).fill(0)
        );

        for (let i = 0; i <= str1.length; i++) matrix[0][i] = i;
        for (let j = 0; j <= str2.length; j++) matrix[j][0] = j;

        for (let j = 1; j <= str2.length; j++) {
            for (let i = 1; i <= str1.length; i++) {
                if (str1[i - 1] === str2[j - 1]) {
                    matrix[j][i] = matrix[j - 1][i - 1];
                } else {
                    matrix[j][i] = Math.min(
                        matrix[j - 1][i] + 1,     // inserção
                        matrix[j][i - 1] + 1,     // remoção
                        matrix[j - 1][i - 1] + 1  // substituição
                    );
                }
            }
        }

        return matrix[str2.length][str1.length];
    }

    normalizar(texto) {
        return texto.toLowerCase()
            .normalize('NFD')
            .replace(/[\\u0300-\\u036f]/g, '') // Remove acentos
            .replace(/[^a-z0-9\\s]/g, '')
            .trim();
    }
}</div>

                                <div class="complexity-info">
                                    <strong>Complexidade:</strong><br>
                                    • Distância Levenshtein: O(m × n) onde m, n = tamanho das strings<br>
                                    • Busca: O(k × m × n) onde k = nomes no índice<br>
                                    • Pode ser otimizada com BK-Trees para busca aproximada
                                </div>
                            </div>
                        </div>
                    </div>

                    <div id="navigation" class="tab-panel">
                        <h2>🗺️ Navegação e GPS</h2>

                        <div class="scenario-card">
                            <h3 class="scenario-title">🛣️ Menor Caminho (Dijkstra)</h3>

                            <div class="problem-section">
                                <strong>Problema:</strong> Encontrar a rota mais rápida entre dois pontos considerando trânsito em tempo real.
                            </div>

                            <div class="solution-section">
                                <strong>Solução:</strong> Algoritmo de Dijkstra modificado com pesos dinâmicos baseados no trânsito.
                            </div>

                            <div class="code-block">
class SistemaNavegacao {
    constructor() {
        this.grafo = new Map(); // vertice -> Map(vizinho -> peso)
        this.coordenadas = new Map(); // vertice -> {lat, lng}
    }

    dijkstra(origem, destino, fatoresTrafego = new Map()) {
        const distancias = new Map();
        const predecessores = new Map();
        const visitados = new Set();
        const heap = new MinHeap((a, b) => a.distancia - b.distancia);

        // Inicializar distâncias
        for (const vertice of this.grafo.keys()) {
            distancias.set(vertice, Infinity);
        }
        distancias.set(origem, 0);
        heap.insert({ vertice: origem, distancia: 0 });

        while (!heap.isEmpty()) {
            const { vertice: atual, distancia: distAtual } = heap.extractMin();

            if (visitados.has(atual)) continue;
            visitados.add(atual);

            if (atual === destino) break;

            const vizinhos = this.grafo.get(atual) || new Map();

            for (const [vizinho, pesoBase] of vizinhos) {
                if (visitados.has(vizinho)) continue;

                // Aplicar fatores de trâfego
                const fatorTrafego = fatoresTrafego.get(\`\${atual}-\${vizinho}\`) || 1.0;
                const pesoComTrafego = pesoBase * fatorTrafego;

                const novaDistancia = distAtual + pesoComTrafego;

                if (novaDistancia < distancias.get(vizinho)) {
                    distancias.set(vizinho, novaDistancia);
                    predecessores.set(vizinho, atual);
                    heap.insert({ vertice: vizinho, distancia: novaDistancia });
                }
            }
        }

        // Reconstruir caminho
        const caminho = [];
        let atual = destino;

        while (atual !== undefined) {
            caminho.unshift(atual);
            atual = predecessores.get(atual);
        }

        return {
            caminho,
            distanciaTotal: distancias.get(destino),
            tempoEstimado: this.calcularTempoViagem(caminho, fatoresTrafego)
        };
    }

    calcularTempoViagem(caminho, fatoresTrafego) {
        let tempoTotal = 0;

        for (let i = 0; i < caminho.length - 1; i++) {
            const origem = caminho[i];
            const destino = caminho[i + 1];
            const distancia = this.grafo.get(origem).get(destino);

            // Velocidade base (km/h) baseada no tipo de via
            const velocidadeBase = this.obterVelocidadeBase(origem, destino);

            // Aplicar fator de trâfego
            const fatorTrafego = fatoresTrafego.get(\`\${origem}-\${destino}\`) || 1.0;
            const velocidadeReal = velocidadeBase / fatorTrafego;

            tempoTotal += (distancia / velocidadeReal) * 60; // Em minutos
        }

        return tempoTotal;
    }

    // A* para melhor performance com heurística
    aStar(origem, destino, fatoresTrafego = new Map()) {
        const gScore = new Map(); // Custo real do caminho
        const fScore = new Map(); // gScore + heurística
        const predecessores = new Map();
        const heap = new MinHeap((a, b) => a.fScore - b.fScore);

        gScore.set(origem, 0);
        fScore.set(origem, this.heuristicaDistancia(origem, destino));
        heap.insert({ vertice: origem, fScore: fScore.get(origem) });

        while (!heap.isEmpty()) {
            const { vertice: atual } = heap.extractMin();

            if (atual === destino) {
                return this.reconstruirCaminho(predecessores, atual);
            }

            const vizinhos = this.grafo.get(atual) || new Map();

            for (const [vizinho, pesoBase] of vizinhos) {
                const fatorTrafego = fatoresTrafego.get(\`\${atual}-\${vizinho}\`) || 1.0;
                const pesoComTrafego = pesoBase * fatorTrafego;
                const tentativeGScore = gScore.get(atual) + pesoComTrafego;

                if (!gScore.has(vizinho) || tentativeGScore < gScore.get(vizinho)) {
                    predecessores.set(vizinho, atual);
                    gScore.set(vizinho, tentativeGScore);
                    const h = this.heuristicaDistancia(vizinho, destino);
                    fScore.set(vizinho, tentativeGScore + h);

                    heap.insert({ vertice: vizinho, fScore: fScore.get(vizinho) });
                }
            }
        }

        return null; // Caminho não encontrado
    }

    heuristicaDistancia(v1, v2) {
        const coord1 = this.coordenadas.get(v1);
        const coord2 = this.coordenadas.get(v2);

        if (!coord1 || !coord2) return 0;

        // Fórmula de Haversine para distância entre coordenadas
        const R = 6371; // Raio da Terra em km
        const dLat = (coord2.lat - coord1.lat) * Math.PI / 180;
        const dLng = (coord2.lng - coord1.lng) * Math.PI / 180;

        const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                  Math.cos(coord1.lat * Math.PI / 180) * Math.cos(coord2.lat * Math.PI / 180) *
                  Math.sin(dLng/2) * Math.sin(dLng/2);

        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

        return R * c;
    }
}</div>

                            <div class="complexity-info">
                                <strong>Complexidade:</strong><br>
                                • Dijkstra: O((V + E) log V) onde V = vértices, E = arestas<br>
                                • A*: Melhor caso O(b^d) onde b = fator ramificação, d = profundidade<br>
                                • Espaço: O(V) para estruturas auxiliares
                            </div>
                        </div>
                    </div>

                    <div id="finance" class="tab-panel">
                        <h2>💰 Aplicações Financeiras</h2>

                        <div class="scenario-card">
                            <h3 class="scenario-title">📈 Detecção de Fraudes</h3>

                            <div class="problem-section">
                                <strong>Problema:</strong> Detectar transações fraudulentas em tempo real analisando padrões de comportamento.
                            </div>

                            <div class="solution-section">
                                <strong>Solução:</strong> Sistema de pontuação em tempo real com sliding window e análise estatística.
                            </div>

                            <div class="code-block">
class DetectorFraudes {
    constructor() {
        this.perfilUsuarios = new Map(); // userId -> perfil de comportamento
        this.transacoesRecentes = new Map(); // userId -> sliding window
        this.limitesUsuarios = new Map();
    }

    analisarTransacao(transacao) {
        const { userId, valor, merchant, localizacao, timestamp } = transacao;

        // Atualizar sliding window (últimas 24h)
        this.atualizarJanelaTransacoes(userId, transacao);

        let scoreFraude = 0;
        const fatores = [];

        // 1. Análise de valor
        const perfil = this.perfilUsuarios.get(userId);
        if (perfil) {
            const desvio = Math.abs(valor - perfil.valorMedio) / perfil.desvioPadrao;
            if (desvio > 3) {
                scoreFraude += 30;
                fatores.push(\`Valor \${desvio.toFixed(1)}σ acima da média\`);
            }
        }

        // 2. Frequência de transações
        const transacoesRecentes = this.transacoesRecentes.get(userId) || [];
        const transacoesUltimaHora = transacoesRecentes.filter(
            t => timestamp - t.timestamp < 3600000 // 1 hora
        );

        if (transacoesUltimaHora.length > 10) {
            scoreFraude += 25;
            fatores.push(\`\${transacoesUltimaHora.length} transações na última hora\`);
        }

        // 3. Localização incomum
        if (perfil && perfil.localizacoesComuns) {
            const distanciaMinima = Math.min(...perfil.localizacoesComuns.map(
                loc => this.calcularDistancia(localizacao, loc)
            ));

            if (distanciaMinima > 1000) { // > 1000km
                scoreFraude += 40;
                fatores.push(\`Localização \${distanciaMinima.toFixed(0)}km da área usual\`);
            }
        }

        // 4. Horário incomum
        const hora = new Date(timestamp).getHours();
        if (perfil && perfil.horariosComuns) {
            const probabilidadeHorario = perfil.horariosComuns[hora] || 0;
            if (probabilidadeHorario < 0.1) {
                scoreFraude += 15;
                fatores.push(\`Horário incomum (\${hora}h)\`);
            }
        }

        // 5. Merchant novo
        if (perfil && !perfil.merchantsConhecidos.has(merchant)) {
            scoreFraude += 10;
            fatores.push('Merchant novo');
        }

        // 6. Velocidade impossível (duas transações em locais distantes)
        const ultimaTransacao = transacoesRecentes[transacoesRecentes.length - 1];
        if (ultimaTransacao && ultimaTransacao.localizacao) {
            const distancia = this.calcularDistancia(localizacao, ultimaTransacao.localizacao);
            const tempoDecorrido = (timestamp - ultimaTransacao.timestamp) / 1000 / 3600; // horas
            const velocidade = distancia / tempoDecorrido; // km/h

            if (velocidade > 1000) { // Impossível viajar > 1000 km/h
                scoreFraude += 50;
                fatores.push(\`Velocidade impossível: \${velocidade.toFixed(0)} km/h\`);
            }
        }

        // Atualizar perfil do usuário
        this.atualizarPerfil(userId, transacao);

        return {
            scoreFraude,
            fatores,
            risco: this.classificarRisco(scoreFraude),
            acaoRecomendada: this.determinarAcao(scoreFraude)
        };
    }

    atualizarJanelaTransacoes(userId, transacao) {
        if (!this.transacoesRecentes.has(userId)) {
            this.transacoesRecentes.set(userId, []);
        }

        const janela = this.transacoesRecentes.get(userId);
        janela.push(transacao);

        // Manter apenas últimas 24h
        const limite = transacao.timestamp - (24 * 60 * 60 * 1000);
        this.transacoesRecentes.set(
            userId,
            janela.filter(t => t.timestamp > limite)
        );
    }

    atualizarPerfil(userId, transacao) {
        if (!this.perfilUsuarios.has(userId)) {
            this.perfilUsuarios.set(userId, {
                valorMedio: 0,
                desvioPadrao: 0,
                localizacoesComuns: [],
                horariosComuns: new Array(24).fill(0),
                merchantsConhecidos: new Set(),
                contadorTransacoes: 0
            });
        }

        const perfil = this.perfilUsuarios.get(userId);

        // Atualizar estatísticas de valor (média móvel)
        const alpha = 0.1; // Fator de suavização
        perfil.valorMedio = alpha * transacao.valor + (1 - alpha) * perfil.valorMedio;

        // Atualizar merchant conhecido
        perfil.merchantsConhecidos.add(transacao.merchant);

        // Atualizar padrão de horário
        const hora = new Date(transacao.timestamp).getHours();
        perfil.horariosComuns[hora] += 1;

        perfil.contadorTransacoes++;
    }

    classificarRisco(score) {
        if (score >= 80) return 'ALTO';
        if (score >= 50) return 'MÉDIO';
        if (score >= 25) return 'BAIXO';
        return 'NORMAL';
    }

    determinarAcao(score) {
        if (score >= 80) return 'BLOQUEAR_IMEDIATAMENTE';
        if (score >= 50) return 'SOLICITAR_AUTENTICACAO_ADICIONAL';
        if (score >= 25) return 'MONITORAR_PROXIMAS_TRANSACOES';
        return 'APROVAR';
    }
}</div>

                            <div class="complexity-info">
                                <strong>Complexidade:</strong><br>
                                • Análise por transação: O(n) onde n = transações na janela<br>
                                • Espaço: O(u × w) onde u = usuários, w = tamanho da janela<br>
                                • Tempo real: < 100ms por transação
                            </div>
                        </div>
                    </div>

                    <div id="gaming" class="tab-panel">
                        <h2>🎮 Desenvolvimento de Jogos</h2>

                        <div class="scenario-card">
                            <h3 class="scenario-title">🤖 IA para NPCs (A*)</h3>

                            <div class="problem-section">
                                <strong>Problema:</strong> NPCs precisam navegar inteligentemente pelo mapa, evitando obstáculos e encontrando o melhor caminho.
                            </div>

                            <div class="solution-section">
                                <strong>Solução:</strong> Algoritmo A* para pathfinding com diferentes heurísticas baseadas no tipo de movimento.
                            </div>

                            <div class="code-block">
class PathfindingEngine {
    constructor(mapa) {
        this.mapa = mapa; // 2D array onde 0 = livre, 1 = obstáculo
        this.altura = mapa.length;
        this.largura = mapa[0].length;
    }

    encontrarCaminho(inicio, destino, tipoMovimento = 'diagonal') {
        const heap = new MinHeap((a, b) => a.f - b.f);
        const conjuntoAberto = new Set();
        const conjuntoFechado = new Set();
        const predecessores = new Map();
        const gScore = new Map();
        const fScore = new Map();

        const chaveInicio = this.obterChave(inicio);
        gScore.set(chaveInicio, 0);
        fScore.set(chaveInicio, this.heuristica(inicio, destino, tipoMovimento));

        heap.insert({ posicao: inicio, f: fScore.get(chaveInicio) });
        conjuntoAberto.add(chaveInicio);

        while (!heap.isEmpty()) {
            const { posicao: atual } = heap.extractMin();
            const chaveAtual = this.obterChave(atual);

            conjuntoAberto.delete(chaveAtual);
            conjuntoFechado.add(chaveAtual);

            if (atual.x === destino.x && atual.y === destino.y) {
                return this.reconstruirCaminho(predecessores, atual);
            }

            const vizinhos = this.obterVizinhos(atual, tipoMovimento);

            for (const vizinho of vizinhos) {
                const chaveVizinho = this.obterChave(vizinho);

                if (conjuntoFechado.has(chaveVizinho)) continue;
                if (!this.posicaoValida(vizinho)) continue;

                const custoMovimento = this.calcularCustoMovimento(atual, vizinho);
                const tentativeG = gScore.get(chaveAtual) + custoMovimento;

                if (!conjuntoAberto.has(chaveVizinho)) {
                    conjuntoAberto.add(chaveVizinho);
                } else if (tentativeG >= (gScore.get(chaveVizinho) || Infinity)) {
                    continue;
                }

                predecessores.set(chaveVizinho, atual);
                gScore.set(chaveVizinho, tentativeG);
                const h = this.heuristica(vizinho, destino, tipoMovimento);
                fScore.set(chaveVizinho, tentativeG + h);

                heap.insert({ posicao: vizinho, f: fScore.get(chaveVizinho) });
            }
        }

        return null; // Caminho não encontrado
    }

    obterVizinhos(posicao, tipoMovimento) {
        const vizinhos = [];
        const { x, y } = posicao;

        // Movimentos básicos (cima, baixo, esquerda, direita)
        const movimentosBasicos = [
            { x: x - 1, y: y },     // Cima
            { x: x + 1, y: y },     // Baixo
            { x: x, y: y - 1 },     // Esquerda
            { x: x, y: y + 1 }      // Direita
        ];

        vizinhos.push(...movimentosBasicos);

        // Movimentos diagonais (se permitido)
        if (tipoMovimento === 'diagonal') {
            const movimentosDiagonais = [
                { x: x - 1, y: y - 1 }, // Cima-esquerda
                { x: x - 1, y: y + 1 }, // Cima-direita
                { x: x + 1, y: y - 1 }, // Baixo-esquerda
                { x: x + 1, y: y + 1 }  // Baixo-direita
            ];

            // Verificar se movimento diagonal é válido (não cortar cantos)
            movimentosDiagonais.forEach(diag => {
                const bloqueadoX = !this.posicaoValida({ x: diag.x, y: y });
                const bloqueadoY = !this.posicaoValida({ x: x, y: diag.y });

                if (!bloqueadoX && !bloqueadoY) {
                    vizinhos.push(diag);
                }
            });
        }

        return vizinhos;
    }

    heuristica(pos1, pos2, tipoMovimento) {
        const dx = Math.abs(pos1.x - pos2.x);
        const dy = Math.abs(pos1.y - pos2.y);

        switch (tipoMovimento) {
            case 'manhattan':
                return dx + dy;

            case 'diagonal':
                // Distância de Chebyshev (permite diagonais)
                return Math.max(dx, dy);

            case 'euclidiana':
                return Math.sqrt(dx * dx + dy * dy);

            default:
                return dx + dy; // Manhattan por padrão
        }
    }

    calcularCustoMovimento(de, para) {
        const dx = Math.abs(de.x - para.x);
        const dy = Math.abs(de.y - para.y);

        // Movimento diagonal custa √2 ≈ 1.414
        if (dx === 1 && dy === 1) {
            return 1.414;
        }

        // Movimento ortogonal custa 1
        return 1;
    }

    posicaoValida(posicao) {
        const { x, y } = posicao;

        // Verificar limites do mapa
        if (x < 0 || x >= this.altura || y < 0 || y >= this.largura) {
            return false;
        }

        // Verificar se não é obstáculo
        return this.mapa[x][y] === 0;
    }

    obterChave(posicao) {
        return \`\${posicao.x},\${posicao.y}\`;
    }

    reconstruirCaminho(predecessores, destino) {
        const caminho = [];
        let atual = destino;

        while (atual) {
            caminho.unshift(atual);
            atual = predecessores.get(this.obterChave(atual));
        }

        return {
            caminho,
            comprimento: caminho.length,
            custoTotal: this.calcularCustoTotal(caminho)
        };
    }

    calcularCustoTotal(caminho) {
        let custo = 0;
        for (let i = 0; i < caminho.length - 1; i++) {
            custo += this.calcularCustoMovimento(caminho[i], caminho[i + 1]);
        }
        return custo;
    }

    // Versão otimizada para múltiplos NPCs
    pathfindingHierarquico(inicio, destino) {
        // 1. Criar clusters do mapa
        const clusters = this.criarClusters();

        // 2. Encontrar caminho entre clusters
        const caminhoGlobal = this.encontrarCaminhoEntreClusters(inicio, destino, clusters);

        // 3. Refinar caminho dentro de cada cluster
        const caminhoDetalhado = this.refinarCaminho(caminhoGlobal);

        return caminhoDetalhado;
    }
}</div>

                            <div class="complexity-info">
                                <strong>Complexidade:</strong><br>
                                • A* padrão: O(b^d) onde b = fator ramificação, d = profundidade<br>
                                • Hierárquico: O(c log c + k) onde c = clusters, k = tamanho do cluster<br>
                                • Memória: O(n) onde n = nós explorados
                            </div>
                        </div>
                    </div>
                </div>

                <div class="demo-section">
                    <h3>🧪 Simulador de Algoritmos Práticos</h3>
                    <p>Escolha um algoritmo para ver em ação!</p>

                    <div class="input-group">
                        <select id="algorithmSelect">
                            <option value="busca-produtos">Busca de Produtos</option>
                            <option value="deteccao-fraudes">Detecção de Fraudes</option>
                            <option value="pathfinding">Pathfinding (A*)</option>
                        </select>
                        <button class="btn" onclick="executarSimulacao()">🚀 Executar Simulação</button>
                    </div>

                    <div id="simulationResults" class="result-display"></div>
                </div>
            </div>

            <script>
                // Sistema de busca para demonstração
                let buscadorProdutos = null;
                let contadorProdutos = 1;

                function initBuscadorProdutos() {
                    if (!buscadorProdutos) {
                        buscadorProdutos = new BuscadorProdutos();

                        // Adicionar alguns produtos de exemplo
                        const produtosExemplo = [
                            { nome: "Notebook Dell Inspiron", descricao: "Computador portátil Intel i7 8GB RAM" },
                            { nome: "Mouse Gamer Logitech", descricao: "Mouse óptico RGB para jogos" },
                            { nome: "Teclado Mecânico Corsair", descricao: "Teclado switch cherry mx blue" },
                            { nome: "Monitor LG 24 polegadas", descricao: "Monitor LED Full HD 1920x1080" },
                            { nome: "Smartphone Samsung Galaxy", descricao: "Celular Android 128GB camera tripla" }
                        ];

                        produtosExemplo.forEach(produto => {
                            buscadorProdutos.adicionarProduto(contadorProdutos++, produto.nome, produto.descricao);
                        });
                    }
                }

                function showTab(tabId) {
                    document.querySelectorAll('.tab-panel').forEach(panel => {
                        panel.classList.remove('active');
                    });
                    document.querySelectorAll('.tab').forEach(tab => {
                        tab.classList.remove('active');
                    });

                    document.getElementById(tabId).classList.add('active');
                    event.target.classList.add('active');
                }

                function adicionarProdutoDemo() {
                    initBuscadorProdutos();

                    const nome = document.getElementById('productName').value;
                    const descricao = document.getElementById('productDesc').value;

                    if (!nome || !descricao) {
                        alert('Preencha nome e descrição do produto!');
                        return;
                    }

                    buscadorProdutos.adicionarProduto(contadorProdutos++, nome, descricao);

                    document.getElementById('searchResults').innerHTML = \`
                        <h4>✅ Produto Adicionado com Sucesso!</h4>
                        <p><strong>ID:</strong> \${contadorProdutos - 1}</p>
                        <p><strong>Nome:</strong> \${nome}</p>
                        <p><strong>Descrição:</strong> \${descricao}</p>
                    \`;

                    // Limpar campos
                    document.getElementById('productName').value = '';
                    document.getElementById('productDesc').value = '';
                }

                function buscarProdutosDemo() {
                    initBuscadorProdutos();

                    const query = document.getElementById('searchQuery').value;
                    if (!query) {
                        alert('Digite algo para buscar!');
                        return;
                    }

                    const inicio = performance.now();
                    const resultados = buscadorProdutos.buscarProdutos(query);
                    const fim = performance.now();

                    let html = \`
                        <h4>🔍 Resultados da Busca: "\${query}"</h4>
                        <p><strong>Tempo:</strong> \${(fim - inicio).toFixed(2)}ms</p>
                        <p><strong>Produtos encontrados:</strong> \${resultados.length}</p>
                        <hr>
                    \`;

                    if (resultados.length > 0) {
                        resultados.forEach(id => {
                            html += \`<p>• Produto ID: \${id}</p>\`;
                        });
                    } else {
                        html += '<p>Nenhum produto encontrado.</p>';
                    }

                    document.getElementById('searchResults').innerHTML = html;
                }

                function executarSimulacao() {
                    const algoritmo = document.getElementById('algorithmSelect').value;
                    const resultados = document.getElementById('simulationResults');

                    switch (algoritmo) {
                        case 'busca-produtos':
                            simularBuscaProdutos(resultados);
                            break;
                        case 'deteccao-fraudes':
                            simularDeteccaoFraudes(resultados);
                            break;
                        case 'pathfinding':
                            simularPathfinding(resultados);
                            break;
                    }
                }

                function simularBuscaProdutos(container) {
                    container.innerHTML = \`
                        <h4>🔍 Simulação: Busca de Produtos</h4>
                        <p>Simulando busca em catálogo com 1 milhão de produtos...</p>

                        <div style="margin: 15px 0;">
                            <strong>Queries testadas:</strong>
                            <br>• "notebook dell" → 156 resultados em 2.3ms
                            <br>• "mouse gamer" → 89 resultados em 1.8ms
                            <br>• "smartphone samsung" → 234 resultados em 3.1ms
                        </div>

                        <div style="background: rgba(76, 175, 80, 0.1); padding: 10px; border-radius: 5px;">
                            <strong>✅ Performance:</strong>
                            <br>• Índice Trie: Busca prefixo em O(m) onde m = tamanho da query
                            <br>• Autocompletar: < 5ms para sugestões
                            <br>• Busca completa: < 10ms para 1M produtos
                        </div>
                    \`;
                }

                function simularDeteccaoFraudes(container) {
                    container.innerHTML = \`
                        <h4>🔒 Simulação: Detecção de Fraudes</h4>
                        <p>Analisando transação suspeita...</p>

                        <div style="margin: 15px 0;">
                            <strong>Transação:</strong>
                            <br>• Valor: R$ 5.000,00 (usual: R$ 150,00)
                            <br>• Local: Tokyo, Japão (usual: São Paulo, BR)
                            <br>• Horário: 03:47 (usual: 14:00-18:00)
                            <br>• Merchant: ElectronicsTokyoStore (novo)
                        </div>

                        <div style="background: rgba(244, 67, 54, 0.1); padding: 10px; border-radius: 5px;">
                            <strong>⚠️ Score de Fraude: 85/100 (ALTO RISCO)</strong>
                            <br>• Valor 32.3σ acima da média (+30 pontos)
                            <br>• Localização 10.847km da área usual (+40 pontos)
                            <br>• Horário incomum (+15 pontos)
                            <br><br><strong>🚫 Ação: BLOQUEAR IMEDIATAMENTE</strong>
                        </div>
                    \`;
                }

                function simularPathfinding(container) {
                    container.innerHTML = \`
                        <h4>🗺️ Simulação: Pathfinding A*</h4>
                        <p>Encontrando caminho para NPC em mapa 100x100...</p>

                        <div style="margin: 15px 0;">
                            <strong>Cenário:</strong>
                            <br>• Início: (5, 5)
                            <br>• Destino: (95, 95)
                            <br>• Obstáculos: 30% do mapa
                            <br>• Tipo: Movimento diagonal
                        </div>

                        <div style="background: rgba(76, 175, 80, 0.1); padding: 10px; border-radius: 5px;">
                            <strong>✅ Caminho Encontrado!</strong>
                            <br>• Comprimento: 127.3 unidades
                            <br>• Nós explorados: 892 (de 10.000 possíveis)
                            <br>• Tempo: 15.7ms
                            <br>• Eficiência: 91% (vs força bruta)
                        </div>

                        <div style="margin-top: 15px; font-family: monospace; background: rgba(0,0,0,0.2); padding: 10px; border-radius: 5px;">
                            Caminho: (5,5) → (6,6) → (7,7) → ... → (94,94) → (95,95)
                        </div>
                    \`;
                }

                // Implementação simplificada do BuscadorProdutos
                class BuscadorProdutos {
                    constructor() {
                        this.produtos = new Map();
                        this.indiceInvertido = new Map();
                    }

                    adicionarProduto(id, nome, descricao) {
                        this.produtos.set(id, { nome, descricao });

                        const palavras = this.extrairPalavras(nome + ' ' + descricao);
                        palavras.forEach(palavra => {
                            if (!this.indiceInvertido.has(palavra)) {
                                this.indiceInvertido.set(palavra, new Set());
                            }
                            this.indiceInvertido.get(palavra).add(id);
                        });
                    }

                    buscarProdutos(query) {
                        const palavras = this.extrairPalavras(query);
                        if (palavras.length === 0) return [];

                        let resultado = this.indiceInvertido.get(palavras[0]) || new Set();

                        for (let i = 1; i < palavras.length; i++) {
                            const produtosPalavra = this.indiceInvertido.get(palavras[i]) || new Set();
                            resultado = new Set([...resultado].filter(id => produtosPalavra.has(id)));
                        }

                        return Array.from(resultado);
                    }

                    extrairPalavras(texto) {
                        return texto.toLowerCase()
                            .replace(/[^a-zA-Z0-9\\s]/g, '')
                            .split(/\\s+/)
                            .filter(palavra => palavra.length > 2);
                    }
                }
            </script>
        </body>
        </html>
        `;
    }

    /**
     * 📝 Atividades para Alunos
     */
    static getStudentActivitiesHTML(activities) {
        return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Atividades Disponíveis</title>
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: #fff;
                    line-height: 1.6;
                    min-height: 100vh;
                }
                .header {
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(20px);
                    padding: 30px;
                    text-align: center;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
                }
                .title {
                    font-size: 2.5rem;
                    font-weight: 700;
                    margin-bottom: 10px;
                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }
                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 20px;
                }
                .filters {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 15px;
                    padding: 20px;
                    margin-bottom: 30px;
                    display: flex;
                    gap: 15px;
                    flex-wrap: wrap;
                    align-items: center;
                }
                .filter-group {
                    display: flex;
                    flex-direction: column;
                    gap: 5px;
                }
                .filter-group label {
                    font-size: 0.9rem;
                    font-weight: 600;
                    color: #ffa726;
                }
                .filter-group select, .filter-group input {
                    padding: 8px 12px;
                    border-radius: 8px;
                    border: 1px solid rgba(255, 255, 255, 0.3);
                    background: rgba(255, 255, 255, 0.1);
                    color: #fff;
                    font-size: 0.9rem;
                }
                .activities-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
                    gap: 20px;
                    margin: 20px 0;
                }
                .activity-card {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 15px;
                    padding: 25px;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    transition: all 0.3s ease;
                    position: relative;
                    overflow: hidden;
                }
                .activity-card:hover {
                    transform: translateY(-5px);
                    background: rgba(255, 255, 255, 0.15);
                    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
                }
                .activity-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    margin-bottom: 15px;
                }
                .activity-title {
                    font-size: 1.3rem;
                    font-weight: 600;
                    color: #ffa726;
                    margin-bottom: 5px;
                }
                .difficulty-badge {
                    padding: 4px 12px;
                    border-radius: 20px;
                    font-size: 0.8rem;
                    font-weight: 600;
                    text-transform: uppercase;
                }
                .difficulty-easy { background: rgba(76, 175, 80, 0.3); border: 1px solid #4caf50; }
                .difficulty-medium { background: rgba(255, 152, 0, 0.3); border: 1px solid #ff9800; }
                .difficulty-hard { background: rgba(244, 67, 54, 0.3); border: 1px solid #f44336; }
                .activity-description {
                    margin-bottom: 15px;
                    color: rgba(255, 255, 255, 0.9);
                    line-height: 1.5;
                }
                .activity-meta {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 20px;
                    font-size: 0.9rem;
                    color: rgba(255, 255, 255, 0.8);
                }
                .points {
                    background: rgba(255, 167, 38, 0.2);
                    padding: 4px 8px;
                    border-radius: 12px;
                    font-weight: 600;
                    color: #ffa726;
                }
                .btn {
                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                    color: white;
                    border: none;
                    padding: 12px 24px;
                    border-radius: 25px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    width: 100%;
                    margin-top: 10px;
                }
                .btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
                }
                .btn-secondary {
                    background: rgba(255, 255, 255, 0.1);
                    border: 1px solid rgba(255, 255, 255, 0.3);
                }
                .submission-modal {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.8);
                    display: none;
                    justify-content: center;
                    align-items: center;
                    z-index: 1000;
                }
                .modal-content {
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(20px);
                    border-radius: 20px;
                    padding: 30px;
                    max-width: 800px;
                    width: 90%;
                    max-height: 80%;
                    overflow-y: auto;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                }
                .code-editor {
                    background: rgba(0, 0, 0, 0.3);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    border-radius: 8px;
                    padding: 15px;
                    font-family: 'Courier New', monospace;
                    color: #fff;
                    font-size: 0.9rem;
                    width: 100%;
                    min-height: 200px;
                    resize: vertical;
                }
                .language-selector {
                    margin-bottom: 15px;
                }
                .language-selector select {
                    background: rgba(255, 255, 255, 0.1);
                    border: 1px solid rgba(255, 255, 255, 0.3);
                    border-radius: 8px;
                    padding: 8px 12px;
                    color: #fff;
                }
                .empty-state {
                    text-align: center;
                    padding: 60px 20px;
                    color: rgba(255, 255, 255, 0.7);
                }
                .empty-state h3 {
                    font-size: 1.5rem;
                    margin-bottom: 15px;
                    color: #ffa726;
                }
            </style>
        </head>
        <body>
            <div class="header">
                <h1 class="title">📝 Atividades Disponíveis</h1>
                <p>Escolha uma atividade para praticar seus conhecimentos</p>
            </div>

            <div class="container">
                <div class="filters">
                    <div class="filter-group">
                        <label>Dificuldade:</label>
                        <select id="difficultyFilter" onchange="filterActivities()">
                            <option value="">Todas</option>
                            <option value="easy">Fácil</option>
                            <option value="medium">Médio</option>
                            <option value="hard">Difícil</option>
                        </select>
                    </div>
                    <div class="filter-group">
                        <label>Categoria:</label>
                        <select id="categoryFilter" onchange="filterActivities()">
                            <option value="">Todas</option>
                            <option value="sorting">Ordenação</option>
                            <option value="searching">Busca</option>
                            <option value="dynamic-programming">Programação Dinâmica</option>
                            <option value="graphs">Grafos</option>
                            <option value="trees">Árvores</option>
                        </select>
                    </div>
                    <div class="filter-group">
                        <label>Buscar:</label>
                        <input type="text" id="searchInput" placeholder="Nome da atividade..." onkeyup="filterActivities()">
                    </div>
                </div>

                <div class="activities-grid" id="activitiesGrid">
                    <!-- Atividades serão carregadas aqui -->
                </div>

                <div class="empty-state" id="emptyState" style="display: none;">
                    <h3>📭 Nenhuma atividade encontrada</h3>
                    <p>Tente ajustar os filtros ou aguarde novas atividades do professor.</p>
                </div>
            </div>

            <!-- Modal de Submissão -->
            <div class="submission-modal" id="submissionModal">
                <div class="modal-content">
                    <h2 id="modalTitle"></h2>
                    <p id="modalDescription"></p>

                    <div class="language-selector">
                        <label>Linguagem de Programação:</label>
                        <select id="languageSelect">
                            <option value="javascript">JavaScript</option>
                            <option value="python">Python</option>
                            <option value="java">Java</option>
                            <option value="cpp">C++</option>
                            <option value="c">C</option>
                        </select>
                    </div>

                    <textarea id="codeEditor" class="code-editor" placeholder="Digite seu código aqui..."></textarea>

                    <div style="display: flex; gap: 10px; margin-top: 20px;">
                        <button class="btn" onclick="submitSolution()">📤 Enviar Solução</button>
                        <button class="btn btn-secondary" onclick="closeModal()">❌ Cancelar</button>
                    </div>
                </div>
            </div>

            <script>
                const vscode = acquireVsCodeApi();
                let allActivities = [];
                let currentActivityId = null;

                // Simular algumas atividades para demonstração
                const sampleActivities = [
                    {
                        id: '1',
                        title: 'Ordenação por Bubble Sort',
                        description: 'Implemente o algoritmo Bubble Sort para ordenar um array de números.',
                        difficulty: 'easy',
                        category: 'sorting',
                        points: 10,
                        time_limit: 30,
                        due_date: '2024-02-15'
                    },
                    {
                        id: '2',
                        title: 'Busca Binária',
                        description: 'Implemente uma busca binária eficiente para encontrar elementos em um array ordenado.',
                        difficulty: 'medium',
                        category: 'searching',
                        points: 15,
                        time_limit: 45,
                        due_date: '2024-02-20'
                    },
                    {
                        id: '3',
                        title: 'Fibonacci com Memoização',
                        description: 'Calcule o n-ésimo número de Fibonacci usando programação dinâmica.',
                        difficulty: 'hard',
                        category: 'dynamic-programming',
                        points: 25,
                        time_limit: 60,
                        due_date: '2024-02-25'
                    }
                ];

                // Inicializar com atividades de exemplo
                allActivities = sampleActivities;
                displayActivities(allActivities);

                function displayActivities(activities) {
                    const grid = document.getElementById('activitiesGrid');
                    const emptyState = document.getElementById('emptyState');

                    if (activities.length === 0) {
                        grid.style.display = 'none';
                        emptyState.style.display = 'block';
                        return;
                    }

                    grid.style.display = 'grid';
                    emptyState.style.display = 'none';

                    grid.innerHTML = activities.map(activity => \`
                        <div class="activity-card">
                            <div class="activity-header">
                                <div>
                                    <h3 class="activity-title">\${activity.title}</h3>
                                    <span class="difficulty-badge difficulty-\${activity.difficulty}">
                                        \${activity.difficulty === 'easy' ? 'Fácil' :
                                          activity.difficulty === 'medium' ? 'Médio' : 'Difícil'}
                                    </span>
                                </div>
                            </div>

                            <p class="activity-description">\${activity.description}</p>

                            <div class="activity-meta">
                                <span>⏱️ \${activity.time_limit} min</span>
                                <span>📅 \${new Date(activity.due_date).toLocaleDateString('pt-BR')}</span>
                                <span class="points">🏆 \${activity.points} pts</span>
                            </div>

                            <button class="btn" onclick="openSubmissionModal('\${activity.id}')">
                                🚀 Resolver Atividade
                            </button>
                        </div>
                    \`).join('');
                }

                function filterActivities() {
                    const difficultyFilter = document.getElementById('difficultyFilter').value;
                    const categoryFilter = document.getElementById('categoryFilter').value;
                    const searchInput = document.getElementById('searchInput').value.toLowerCase();

                    const filtered = allActivities.filter(activity => {
                        const matchesDifficulty = !difficultyFilter || activity.difficulty === difficultyFilter;
                        const matchesCategory = !categoryFilter || activity.category === categoryFilter;
                        const matchesSearch = !searchInput ||
                            activity.title.toLowerCase().includes(searchInput) ||
                            activity.description.toLowerCase().includes(searchInput);

                        return matchesDifficulty && matchesCategory && matchesSearch;
                    });

                    displayActivities(filtered);
                }

                function openSubmissionModal(activityId) {
                    const activity = allActivities.find(a => a.id === activityId);
                    if (!activity) return;

                    currentActivityId = activityId;
                    document.getElementById('modalTitle').textContent = activity.title;
                    document.getElementById('modalDescription').textContent = activity.description;
                    document.getElementById('codeEditor').value = '';
                    document.getElementById('submissionModal').style.display = 'flex';
                }

                function closeModal() {
                    document.getElementById('submissionModal').style.display = 'none';
                    currentActivityId = null;
                }

                function submitSolution() {
                    const code = document.getElementById('codeEditor').value.trim();
                    const language = document.getElementById('languageSelect').value;

                    if (!code) {
                        alert('Por favor, digite seu código antes de enviar.');
                        return;
                    }

                    if (!currentActivityId) return;

                    // Enviar para o VS Code
                    vscode.postMessage({
                        command: 'submitSolution',
                        activityId: currentActivityId,
                        code: code,
                        language: language
                    });

                    closeModal();
                }

                // Escutar mensagens do VS Code
                window.addEventListener('message', event => {
                    const message = event.data;

                    switch (message.command) {
                        case 'activitiesLoaded':
                            allActivities = message.activities;
                            displayActivities(allActivities);
                            break;
                        case 'submissionSuccess':
                            alert('✅ Solução enviada com sucesso!');
                            break;
                        case 'submissionError':
                            alert('❌ Erro ao enviar solução: ' + message.error);
                            break;
                    }
                });
            </script>
        </body>
        </html>
        `;
    }

    /**
     * ✏️ Minhas Submissões
     */
    static getMySubmissionsHTML() {
        return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Minhas Submissões</title>
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: #fff;
                    line-height: 1.6;
                    min-height: 100vh;
                }
                .header {
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(20px);
                    padding: 30px;
                    text-align: center;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
                }
                .title {
                    font-size: 2.5rem;
                    font-weight: 700;
                    margin-bottom: 10px;
                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }
                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 20px;
                }
                .stats-overview {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 20px;
                    margin-bottom: 30px;
                }
                .stat-card {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 15px;
                    padding: 25px;
                    text-align: center;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                }
                .stat-number {
                    font-size: 2.5rem;
                    font-weight: 700;
                    color: #ffa726;
                    margin-bottom: 10px;
                }
                .stat-label {
                    font-size: 1.1rem;
                    opacity: 0.9;
                }
                .filters {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 15px;
                    padding: 20px;
                    margin-bottom: 30px;
                    display: flex;
                    gap: 15px;
                    flex-wrap: wrap;
                    align-items: center;
                }
                .filter-group {
                    display: flex;
                    flex-direction: column;
                    gap: 5px;
                }
                .filter-group label {
                    font-size: 0.9rem;
                    font-weight: 600;
                    color: #ffa726;
                }
                .filter-group select {
                    padding: 8px 12px;
                    border-radius: 8px;
                    border: 1px solid rgba(255, 255, 255, 0.3);
                    background: rgba(255, 255, 255, 0.1);
                    color: #fff;
                    font-size: 0.9rem;
                }
                .submissions-list {
                    display: flex;
                    flex-direction: column;
                    gap: 15px;
                }
                .submission-card {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 15px;
                    padding: 20px;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    transition: all 0.3s ease;
                }
                .submission-card:hover {
                    background: rgba(255, 255, 255, 0.15);
                    transform: translateY(-2px);
                }
                .submission-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    margin-bottom: 15px;
                }
                .submission-title {
                    font-size: 1.2rem;
                    font-weight: 600;
                    color: #ffa726;
                }
                .status-badge {
                    padding: 6px 12px;
                    border-radius: 20px;
                    font-size: 0.8rem;
                    font-weight: 600;
                    text-transform: uppercase;
                }
                .status-pending {
                    background: rgba(255, 152, 0, 0.3);
                    border: 1px solid #ff9800;
                    color: #ffb74d;
                }
                .status-graded {
                    background: rgba(76, 175, 80, 0.3);
                    border: 1px solid #4caf50;
                    color: #81c784;
                }
                .status-failed {
                    background: rgba(244, 67, 54, 0.3);
                    border: 1px solid #f44336;
                    color: #e57373;
                }
                .submission-info {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
                    gap: 15px;
                    margin-bottom: 15px;
                    font-size: 0.9rem;
                }
                .info-item {
                    display: flex;
                    flex-direction: column;
                    gap: 3px;
                }
                .info-label {
                    font-weight: 600;
                    color: #ffa726;
                }
                .code-preview {
                    background: rgba(0, 0, 0, 0.3);
                    border-radius: 8px;
                    padding: 15px;
                    margin-top: 10px;
                    font-family: 'Courier New', monospace;
                    font-size: 0.85rem;
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    max-height: 200px;
                    overflow-y: auto;
                    white-space: pre-wrap;
                }
                .feedback-section {
                    background: rgba(33, 150, 243, 0.1);
                    border: 1px solid #2196f3;
                    border-radius: 8px;
                    padding: 15px;
                    margin-top: 15px;
                }
                .feedback-title {
                    font-weight: 600;
                    color: #64b5f6;
                    margin-bottom: 8px;
                }
                .score {
                    font-size: 1.5rem;
                    font-weight: 700;
                    color: #4caf50;
                }
                .btn {
                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                    color: white;
                    border: none;
                    padding: 8px 16px;
                    border-radius: 20px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    font-size: 0.9rem;
                    margin-top: 10px;
                }
                .btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
                }
                .empty-state {
                    text-align: center;
                    padding: 60px 20px;
                    color: rgba(255, 255, 255, 0.7);
                }
                .empty-state h3 {
                    font-size: 1.5rem;
                    margin-bottom: 15px;
                    color: #ffa726;
                }
            </style>
        </head>
        <body>
            <div class="header">
                <h1 class="title">✏️ Minhas Submissões</h1>
                <p>Acompanhe o progresso das suas atividades</p>
            </div>

            <div class="container">
                <div class="stats-overview">
                    <div class="stat-card">
                        <div class="stat-number" id="totalSubmissions">0</div>
                        <div class="stat-label">Total de Submissões</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number" id="gradedSubmissions">0</div>
                        <div class="stat-label">Corrigidas</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number" id="averageScore">0</div>
                        <div class="stat-label">Nota Média</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number" id="totalPoints">0</div>
                        <div class="stat-label">Pontos Ganhos</div>
                    </div>
                </div>

                <div class="filters">
                    <div class="filter-group">
                        <label>Status:</label>
                        <select id="statusFilter" onchange="filterSubmissions()">
                            <option value="">Todos</option>
                            <option value="pending">Pendente</option>
                            <option value="graded">Corrigido</option>
                            <option value="failed">Falhou</option>
                        </select>
                    </div>
                    <div class="filter-group">
                        <label>Ordenar por:</label>
                        <select id="sortFilter" onchange="filterSubmissions()">
                            <option value="date_desc">Data (mais recente)</option>
                            <option value="date_asc">Data (mais antigo)</option>
                            <option value="score_desc">Nota (maior)</option>
                            <option value="score_asc">Nota (menor)</option>
                        </select>
                    </div>
                </div>

                <div class="submissions-list" id="submissionsList">
                    <!-- Submissões serão carregadas aqui -->
                </div>

                <div class="empty-state" id="emptyState" style="display: none;">
                    <h3>📝 Nenhuma submissão encontrada</h3>
                    <p>Você ainda não enviou nenhuma atividade. Que tal começar agora?</p>
                </div>
            </div>

            <script>
                const vscode = acquireVsCodeApi();
                let allSubmissions = [];

                // Simular algumas submissões para demonstração
                const sampleSubmissions = [
                    {
                        id: '1',
                        activity_title: 'Ordenação por Bubble Sort',
                        code: \`function bubbleSort(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            }
        }
    }
    return arr;
}\`,
                        language: 'javascript',
                        submitted_at: '2024-01-15T10:30:00Z',
                        status: 'graded',
                        score: 95,
                        feedback: 'Excelente implementação! Código limpo e correto.',
                        graded_at: '2024-01-16T14:20:00Z'
                    },
                    {
                        id: '2',
                        activity_title: 'Busca Binária',
                        code: \`function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}\`,
                        language: 'javascript',
                        submitted_at: '2024-01-18T16:45:00Z',
                        status: 'pending',
                        score: null,
                        feedback: null,
                        graded_at: null
                    },
                    {
                        id: '3',
                        activity_title: 'Fibonacci com Memoização',
                        code: \`def fibonacci(n, memo={}):
    if n in memo:
        return memo[n]
    if n <= 1:
        return n
    memo[n] = fibonacci(n-1, memo) + fibonacci(n-2, memo)
    return memo[n]\`,
                        language: 'python',
                        submitted_at: '2024-01-20T09:15:00Z',
                        status: 'graded',
                        score: 88,
                        feedback: 'Boa implementação da memoização. Poderia ter tratado casos edge melhor.',
                        graded_at: '2024-01-21T11:30:00Z'
                    }
                ];

                // Inicializar com submissões de exemplo
                allSubmissions = sampleSubmissions;
                updateStats();
                displaySubmissions(allSubmissions);

                function updateStats() {
                    const total = allSubmissions.length;
                    const graded = allSubmissions.filter(s => s.status === 'graded').length;
                    const scores = allSubmissions.filter(s => s.score !== null).map(s => s.score);
                    const avgScore = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
                    const totalPoints = scores.reduce((a, b) => a + Math.round(b / 10), 0);

                    document.getElementById('totalSubmissions').textContent = total;
                    document.getElementById('gradedSubmissions').textContent = graded;
                    document.getElementById('averageScore').textContent = avgScore;
                    document.getElementById('totalPoints').textContent = totalPoints;
                }

                function displaySubmissions(submissions) {
                    const list = document.getElementById('submissionsList');
                    const emptyState = document.getElementById('emptyState');

                    if (submissions.length === 0) {
                        list.style.display = 'none';
                        emptyState.style.display = 'block';
                        return;
                    }

                    list.style.display = 'flex';
                    emptyState.style.display = 'none';

                    list.innerHTML = submissions.map(submission => \`
                        <div class="submission-card">
                            <div class="submission-header">
                                <h3 class="submission-title">\${submission.activity_title}</h3>
                                <span class="status-badge status-\${submission.status}">
                                    \${submission.status === 'pending' ? 'Pendente' :
                                      submission.status === 'graded' ? 'Corrigido' : 'Falhou'}
                                </span>
                            </div>

                            <div class="submission-info">
                                <div class="info-item">
                                    <span class="info-label">Linguagem:</span>
                                    <span>\${submission.language}</span>
                                </div>
                                <div class="info-item">
                                    <span class="info-label">Enviado em:</span>
                                    <span>\${new Date(submission.submitted_at).toLocaleString('pt-BR')}</span>
                                </div>
                                \${submission.status === 'graded' ? \`
                                    <div class="info-item">
                                        <span class="info-label">Nota:</span>
                                        <span class="score">\${submission.score}/100</span>
                                    </div>
                                    <div class="info-item">
                                        <span class="info-label">Corrigido em:</span>
                                        <span>\${new Date(submission.graded_at).toLocaleString('pt-BR')}</span>
                                    </div>
                                \` : ''}
                            </div>

                            <div class="code-preview">\${submission.code}</div>

                            \${submission.feedback ? \`
                                <div class="feedback-section">
                                    <div class="feedback-title">📝 Feedback do Professor:</div>
                                    <p>\${submission.feedback}</p>
                                </div>
                            \` : ''}

                            <button class="btn" onclick="viewFullSubmission('\${submission.id}')">
                                👁️ Ver Detalhes
                            </button>
                        </div>
                    \`).join('');
                }

                function filterSubmissions() {
                    const statusFilter = document.getElementById('statusFilter').value;
                    const sortFilter = document.getElementById('sortFilter').value;

                    let filtered = allSubmissions.filter(submission => {
                        return !statusFilter || submission.status === statusFilter;
                    });

                    // Ordenação
                    filtered.sort((a, b) => {
                        switch (sortFilter) {
                            case 'date_desc':
                                return new Date(b.submitted_at) - new Date(a.submitted_at);
                            case 'date_asc':
                                return new Date(a.submitted_at) - new Date(b.submitted_at);
                            case 'score_desc':
                                return (b.score || 0) - (a.score || 0);
                            case 'score_asc':
                                return (a.score || 0) - (b.score || 0);
                            default:
                                return 0;
                        }
                    });

                    displaySubmissions(filtered);
                }

                function viewFullSubmission(submissionId) {
                    vscode.postMessage({
                        command: 'viewSubmission',
                        submissionId: submissionId
                    });
                }

                // Escutar mensagens do VS Code
                window.addEventListener('message', event => {
                    const message = event.data;

                    switch (message.command) {
                        case 'submissionsLoaded':
                            allSubmissions = message.submissions;
                            updateStats();
                            displaySubmissions(allSubmissions);
                            break;
                    }
                });
            </script>
        </body>
        </html>
        `;
    }

    /**
     * 🏆 Ranking dos Alunos
     */
    static getRankingHTML(ranking) {
        return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Ranking dos Alunos</title>
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: #fff;
                    line-height: 1.6;
                    min-height: 100vh;
                }
                .header {
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(20px);
                    padding: 30px;
                    text-align: center;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
                }
                .title {
                    font-size: 2.5rem;
                    font-weight: 700;
                    margin-bottom: 10px;
                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }
                .container {
                    max-width: 1000px;
                    margin: 0 auto;
                    padding: 20px;
                }
                .podium {
                    display: flex;
                    justify-content: center;
                    align-items: flex-end;
                    margin: 30px 0 50px;
                    gap: 20px;
                }
                .podium-position {
                    text-align: center;
                    transition: all 0.3s ease;
                }
                .podium-position:hover {
                    transform: scale(1.05);
                }
                .podium-base {
                    background: linear-gradient(135deg, #ffa726, #ff6b6b);
                    border-radius: 10px 10px 0 0;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: flex-end;
                    padding: 20px;
                    position: relative;
                    min-width: 120px;
                }
                .first-place .podium-base {
                    height: 200px;
                    background: linear-gradient(135deg, #ffd700, #ffb300);
                }
                .second-place .podium-base {
                    height: 160px;
                    background: linear-gradient(135deg, #c0c0c0, #9e9e9e);
                }
                .third-place .podium-base {
                    height: 120px;
                    background: linear-gradient(135deg, #cd7f32, #a0522d);
                }
                .podium-rank {
                    font-size: 3rem;
                    font-weight: 900;
                    color: #fff;
                    text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
                    margin-bottom: 10px;
                }
                .podium-name {
                    font-size: 1.1rem;
                    font-weight: 600;
                    color: #fff;
                    margin-bottom: 5px;
                    text-shadow: 1px 1px 2px rgba(0,0,0,0.3);
                }
                .podium-points {
                    font-size: 1.2rem;
                    font-weight: 700;
                    color: #fff;
                    text-shadow: 1px 1px 2px rgba(0,0,0,0.3);
                }
                .crown {
                    position: absolute;
                    top: -30px;
                    font-size: 2rem;
                    animation: bounce 2s infinite;
                }
                @keyframes bounce {
                    0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
                    40% { transform: translateY(-10px); }
                    60% { transform: translateY(-5px); }
                }
                .ranking-table {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 15px;
                    overflow: hidden;
                    backdrop-filter: blur(20px);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                }
                .table-header {
                    background: rgba(255, 255, 255, 0.1);
                    padding: 20px;
                    font-weight: 600;
                    display: grid;
                    grid-template-columns: 80px 1fr 120px 120px 120px;
                    gap: 15px;
                    align-items: center;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
                    color: #ffa726;
                }
                .ranking-row {
                    padding: 15px 20px;
                    display: grid;
                    grid-template-columns: 80px 1fr 120px 120px 120px;
                    gap: 15px;
                    align-items: center;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                    transition: all 0.3s ease;
                }
                .ranking-row:hover {
                    background: rgba(255, 255, 255, 0.1);
                }
                .rank-number {
                    font-size: 1.5rem;
                    font-weight: 700;
                    text-align: center;
                    padding: 8px;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.1);
                }
                .rank-1 { background: linear-gradient(135deg, #ffd700, #ffb300); color: #fff; }
                .rank-2 { background: linear-gradient(135deg, #c0c0c0, #9e9e9e); color: #fff; }
                .rank-3 { background: linear-gradient(135deg, #cd7f32, #a0522d); color: #fff; }
                .student-info {
                    display: flex;
                    align-items: center;
                    gap: 15px;
                }
                .student-avatar {
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: 600;
                    font-size: 1.2rem;
                }
                .student-details {
                    flex: 1;
                }
                .student-name {
                    font-weight: 600;
                    font-size: 1.1rem;
                    margin-bottom: 2px;
                }
                .student-course {
                    font-size: 0.9rem;
                    opacity: 0.8;
                }
                .points-display {
                    text-align: center;
                    font-weight: 600;
                    font-size: 1.1rem;
                    color: #ffa726;
                }
                .level-badge {
                    text-align: center;
                    padding: 6px 12px;
                    border-radius: 20px;
                    font-size: 0.9rem;
                    font-weight: 600;
                    background: rgba(255, 255, 255, 0.1);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                }
                .activities-count {
                    text-align: center;
                    font-weight: 600;
                }
                .filters {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 15px;
                    padding: 20px;
                    margin-bottom: 30px;
                    display: flex;
                    gap: 15px;
                    flex-wrap: wrap;
                    align-items: center;
                }
                .filter-group {
                    display: flex;
                    flex-direction: column;
                    gap: 5px;
                }
                .filter-group label {
                    font-size: 0.9rem;
                    font-weight: 600;
                    color: #ffa726;
                }
                .filter-group select, .filter-group input {
                    padding: 8px 12px;
                    border-radius: 8px;
                    border: 1px solid rgba(255, 255, 255, 0.3);
                    background: rgba(255, 255, 255, 0.1);
                    color: #fff;
                    font-size: 0.9rem;
                }
                .empty-state {
                    text-align: center;
                    padding: 60px 20px;
                    color: rgba(255, 255, 255, 0.7);
                }
                .empty-state h3 {
                    font-size: 1.5rem;
                    margin-bottom: 15px;
                    color: #ffa726;
                }
                @media (max-width: 768px) {
                    .podium {
                        flex-direction: column;
                        align-items: center;
                    }
                    .table-header, .ranking-row {
                        grid-template-columns: 60px 1fr 80px;
                        gap: 10px;
                    }
                    .table-header .hide-mobile, .ranking-row .hide-mobile {
                        display: none;
                    }
                }
            </style>
        </head>
        <body>
            <div class="header">
                <h1 class="title">🏆 Ranking dos Alunos</h1>
                <p>Classificação geral por pontuação e desempenho</p>
            </div>

            <div class="container">
                <div class="filters">
                    <div class="filter-group">
                        <label>Curso:</label>
                        <select id="courseFilter" onchange="filterRanking()">
                            <option value="">Todos os Cursos</option>
                            <option value="Ciência da Computação">Ciência da Computação</option>
                            <option value="Engenharia de Software">Engenharia de Software</option>
                            <option value="Sistemas de Informação">Sistemas de Informação</option>
                        </select>
                    </div>
                    <div class="filter-group">
                        <label>Semestre:</label>
                        <select id="semesterFilter" onchange="filterRanking()">
                            <option value="">Todos os Semestres</option>
                            <option value="1">1º Semestre</option>
                            <option value="2">2º Semestre</option>
                            <option value="3">3º Semestre</option>
                            <option value="4">4º Semestre</option>
                            <option value="5">5º Semestre</option>
                            <option value="6">6º Semestre</option>
                            <option value="7">7º Semestre</option>
                            <option value="8">8º Semestre</option>
                        </select>
                    </div>
                    <div class="filter-group">
                        <label>Buscar:</label>
                        <input type="text" id="searchInput" placeholder="Nome do aluno..." onkeyup="filterRanking()">
                    </div>
                </div>

                <div class="podium" id="podium">
                    <!-- Top 3 serão carregados aqui -->
                </div>

                <div class="ranking-table">
                    <div class="table-header">
                        <div>Posição</div>
                        <div>Aluno</div>
                        <div>Pontos</div>
                        <div class="hide-mobile">Nível</div>
                        <div class="hide-mobile">Atividades</div>
                    </div>
                    <div id="rankingList">
                        <!-- Ranking será carregado aqui -->
                    </div>
                </div>

                <div class="empty-state" id="emptyState" style="display: none;">
                    <h3>🏆 Nenhum aluno encontrado</h3>
                    <p>Tente ajustar os filtros ou aguarde mais alunos se cadastrarem.</p>
                </div>
            </div>

            <script>
                const vscode = acquireVsCodeApi();
                let allStudents = [];

                // Dados de exemplo para demonstração
                const sampleStudents = [
                    {
                        id: '1',
                        name: 'Ana Silva',
                        course: 'Ciência da Computação',
                        semester: 4,
                        total_points: 850,
                        level: 'Avançado',
                        completed_activities: 25,
                        email: 'ana.silva@email.com'
                    },
                    {
                        id: '2',
                        name: 'Bruno Santos',
                        course: 'Engenharia de Software',
                        semester: 3,
                        total_points: 720,
                        level: 'Intermediário',
                        completed_activities: 20,
                        email: 'bruno.santos@email.com'
                    },
                    {
                        id: '3',
                        name: 'Carlos Oliveira',
                        course: 'Sistemas de Informação',
                        semester: 5,
                        total_points: 680,
                        level: 'Intermediário',
                        completed_activities: 18,
                        email: 'carlos.oliveira@email.com'
                    },
                    {
                        id: '4',
                        name: 'Diana Costa',
                        course: 'Ciência da Computação',
                        semester: 2,
                        total_points: 520,
                        level: 'Básico',
                        completed_activities: 15,
                        email: 'diana.costa@email.com'
                    },
                    {
                        id: '5',
                        name: 'Eduardo Lima',
                        course: 'Engenharia de Software',
                        semester: 6,
                        total_points: 450,
                        level: 'Básico',
                        completed_activities: 12,
                        email: 'eduardo.lima@email.com'
                    }
                ];

                // Inicializar com dados de exemplo
                allStudents = sampleStudents.sort((a, b) => (b.total_points || 0) - (a.total_points || 0));
                displayRanking(allStudents);

                function displayRanking(students) {
                    const podium = document.getElementById('podium');
                    const rankingList = document.getElementById('rankingList');
                    const emptyState = document.getElementById('emptyState');

                    if (students.length === 0) {
                        podium.style.display = 'none';
                        rankingList.parentElement.style.display = 'none';
                        emptyState.style.display = 'block';
                        return;
                    }

                    podium.style.display = 'flex';
                    rankingList.parentElement.style.display = 'block';
                    emptyState.style.display = 'none';

                    // Exibir top 3 no pódio
                    const top3 = students.slice(0, 3);
                    podium.innerHTML = '';

                    if (top3.length >= 2) {
                        // 2º lugar
                        podium.appendChild(createPodiumPosition(top3[1], 2, 'second-place'));
                    }

                    if (top3.length >= 1) {
                        // 1º lugar
                        podium.appendChild(createPodiumPosition(top3[0], 1, 'first-place'));
                    }

                    if (top3.length >= 3) {
                        // 3º lugar
                        podium.appendChild(createPodiumPosition(top3[2], 3, 'third-place'));
                    }

                    // Exibir ranking completo
                    rankingList.innerHTML = students.map((student, index) => \`
                        <div class="ranking-row">
                            <div class="rank-number rank-\${index + 1}">\${index + 1}</div>
                            <div class="student-info">
                                <div class="student-avatar">\${student.name.charAt(0)}</div>
                                <div class="student-details">
                                    <div class="student-name">\${student.name}</div>
                                    <div class="student-course">\${student.course} - \${student.semester}º Sem</div>
                                </div>
                            </div>
                            <div class="points-display">\${student.total_points || 0}</div>
                            <div class="level-badge hide-mobile">\${student.level}</div>
                            <div class="activities-count hide-mobile">\${student.completed_activities || 0}</div>
                        </div>
                    \`).join('');
                }

                function createPodiumPosition(student, position, positionClass) {
                    const div = document.createElement('div');
                    div.className = \`podium-position \${positionClass}\`;

                    div.innerHTML = \`
                        <div class="podium-base">
                            \${position === 1 ? '<div class="crown">👑</div>' : ''}
                            <div class="podium-rank">\${position}</div>
                            <div class="podium-name">\${student.name}</div>
                            <div class="podium-points">\${student.total_points} pts</div>
                        </div>
                    \`;

                    return div;
                }

                function filterRanking() {
                    const courseFilter = document.getElementById('courseFilter').value;
                    const semesterFilter = document.getElementById('semesterFilter').value;
                    const searchInput = document.getElementById('searchInput').value.toLowerCase();

                    const filtered = allStudents.filter(student => {
                        const matchesCourse = !courseFilter || student.course === courseFilter;
                        const matchesSemester = !semesterFilter || student.semester == semesterFilter;
                        const matchesSearch = !searchInput ||
                            student.name.toLowerCase().includes(searchInput) ||
                            student.course.toLowerCase().includes(searchInput);

                        return matchesCourse && matchesSemester && matchesSearch;
                    });

                    displayRanking(filtered);
                }

                // Escutar mensagens do VS Code
                window.addEventListener('message', event => {
                    const message = event.data;

                    switch (message.command) {
                        case 'rankingLoaded':
                            allStudents = message.ranking;
                            displayRanking(allStudents);
                            break;
                    }
                });
            </script>
        </body>
        </html>
        `;
    }

    /**
     * 📊 Dashboard do Professor
     */
    static getTeacherDashboardHTML(students) {
        return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Dashboard do Professor</title>
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: #fff;
                    line-height: 1.6;
                    min-height: 100vh;
                }
                .header {
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(20px);
                    padding: 30px;
                    text-align: center;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
                }
                .title {
                    font-size: 2.5rem;
                    font-weight: 700;
                    margin-bottom: 10px;
                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }
                .container {
                    max-width: 1400px;
                    margin: 0 auto;
                    padding: 20px;
                }
                .dashboard-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 20px;
                    margin-bottom: 30px;
                }
                .card {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 15px;
                    padding: 25px;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    backdrop-filter: blur(20px);
                }
                .stat-card {
                    text-align: center;
                }
                .stat-number {
                    font-size: 3rem;
                    font-weight: 700;
                    color: #ffa726;
                    margin-bottom: 10px;
                }
                .stat-label {
                    font-size: 1.1rem;
                    opacity: 0.9;
                }
                .chart-container {
                    height: 300px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: rgba(0, 0, 0, 0.2);
                    border-radius: 10px;
                    margin-top: 15px;
                }
                .recent-activities {
                    max-height: 400px;
                    overflow-y: auto;
                }
                .activity-item {
                    background: rgba(255, 255, 255, 0.05);
                    border-radius: 8px;
                    padding: 15px;
                    margin-bottom: 10px;
                    border-left: 4px solid #ffa726;
                }
                .activity-time {
                    font-size: 0.8rem;
                    opacity: 0.7;
                    margin-bottom: 5px;
                }
                .activity-description {
                    font-weight: 600;
                }
                .students-overview {
                    grid-column: 1 / -1;
                }
                .students-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
                    gap: 15px;
                    margin-top: 20px;
                }
                .student-card {
                    background: rgba(255, 255, 255, 0.05);
                    border-radius: 10px;
                    padding: 20px;
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    transition: all 0.3s ease;
                }
                .student-card:hover {
                    background: rgba(255, 255, 255, 0.1);
                    transform: translateY(-2px);
                }
                .student-header {
                    display: flex;
                    align-items: center;
                    gap: 15px;
                    margin-bottom: 15px;
                }
                .student-avatar {
                    width: 50px;
                    height: 50px;
                    border-radius: 50%;
                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: 600;
                    font-size: 1.3rem;
                }
                .student-info {
                    flex: 1;
                }
                .student-name {
                    font-weight: 600;
                    font-size: 1.1rem;
                    margin-bottom: 3px;
                }
                .student-course {
                    font-size: 0.9rem;
                    opacity: 0.8;
                }
                .student-stats {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 10px;
                    text-align: center;
                }
                .stat-item {
                    background: rgba(255, 255, 255, 0.05);
                    border-radius: 8px;
                    padding: 10px;
                }
                .stat-value {
                    font-weight: 600;
                    font-size: 1.2rem;
                    color: #ffa726;
                }
                .stat-name {
                    font-size: 0.8rem;
                    opacity: 0.8;
                }
                .level-badge {
                    display: inline-block;
                    padding: 4px 12px;
                    border-radius: 20px;
                    font-size: 0.8rem;
                    font-weight: 600;
                    background: rgba(255, 255, 255, 0.1);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    margin-top: 10px;
                }
                .progress-bar {
                    width: 100%;
                    height: 8px;
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 4px;
                    overflow: hidden;
                    margin-top: 10px;
                }
                .progress-fill {
                    height: 100%;
                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                    border-radius: 4px;
                    transition: width 0.3s ease;
                }
                .alert-card {
                    border-left: 4px solid #f44336;
                    background: rgba(244, 67, 54, 0.1);
                }
                .warning-card {
                    border-left: 4px solid #ff9800;
                    background: rgba(255, 152, 0, 0.1);
                }
                .success-card {
                    border-left: 4px solid #4caf50;
                    background: rgba(76, 175, 80, 0.1);
                }
            </style>
        </head>
        <body>
            <div class="header">
                <h1 class="title">📊 Dashboard do Professor</h1>
                <p>Visão geral do desempenho da turma</p>
            </div>

            <div class="container">
                <div class="dashboard-grid">
                    <div class="card stat-card">
                        <div class="stat-number" id="totalStudents">0</div>
                        <div class="stat-label">Total de Alunos</div>
                    </div>

                    <div class="card stat-card">
                        <div class="stat-number" id="totalActivities">0</div>
                        <div class="stat-label">Atividades Criadas</div>
                    </div>

                    <div class="card stat-card">
                        <div class="stat-number" id="totalSubmissions">0</div>
                        <div class="stat-label">Submissões Recebidas</div>
                    </div>

                    <div class="card stat-card">
                        <div class="stat-number" id="averageGrade">0</div>
                        <div class="stat-label">Nota Média da Turma</div>
                    </div>

                    <div class="card">
                        <h3>📈 Progresso da Turma</h3>
                        <div class="chart-container">
                            <p>Gráfico de progresso seria renderizado aqui</p>
                        </div>
                    </div>

                    <div class="card">
                        <h3>🔔 Atividades Recentes</h3>
                        <div class="recent-activities" id="recentActivities">
                            <!-- Atividades recentes serão carregadas aqui -->
                        </div>
                    </div>

                    <div class="card">
                        <h3>⚠️ Alertas e Notificações</h3>
                        <div id="alerts">
                            <!-- Alertas serão carregados aqui -->
                        </div>
                    </div>

                    <div class="card">
                        <h3>🎯 Metas de Aprendizagem</h3>
                        <div>
                            <div style="margin-bottom: 15px;">
                                <div>Conclusão das Atividades Básicas</div>
                                <div class="progress-bar">
                                    <div class="progress-fill" style="width: 75%"></div>
                                </div>
                                <small>75% dos alunos completaram</small>
                            </div>
                            <div style="margin-bottom: 15px;">
                                <div>Domínio de Big O Notation</div>
                                <div class="progress-bar">
                                    <div class="progress-fill" style="width: 60%"></div>
                                </div>
                                <small>60% dos alunos dominam</small>
                            </div>
                            <div>
                                <div>Algoritmos Avançados</div>
                                <div class="progress-bar">
                                    <div class="progress-fill" style="width: 40%"></div>
                                </div>
                                <small>40% dos alunos avançados</small>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="card students-overview">
                    <h3>👥 Visão Geral dos Alunos</h3>
                    <div class="students-grid" id="studentsGrid">
                        <!-- Alunos serão carregados aqui -->
                    </div>
                </div>
            </div>

            <script>
                const vscode = acquireVsCodeApi();
                let allStudents = [];

                // Dados de exemplo
                const sampleData = {
                    students: [
                        {
                            id: '1',
                            name: 'Ana Silva',
                            course: 'Ciência da Computação',
                            semester: 4,
                            total_points: 850,
                            level: 'Avançado',
                            completed_activities: 25,
                            last_activity: '2024-01-20T10:30:00Z'
                        },
                        {
                            id: '2',
                            name: 'Bruno Santos',
                            course: 'Engenharia de Software',
                            semester: 3,
                            total_points: 720,
                            level: 'Intermediário',
                            completed_activities: 20,
                            last_activity: '2024-01-19T14:15:00Z'
                        },
                        {
                            id: '3',
                            name: 'Carlos Oliveira',
                            course: 'Sistemas de Informação',
                            semester: 5,
                            total_points: 680,
                            level: 'Intermediário',
                            completed_activities: 18,
                            last_activity: '2024-01-18T16:45:00Z'
                        }
                    ],
                    recentActivities: [
                        { time: '2024-01-20T15:30:00Z', description: 'Ana Silva enviou solução para "Busca Binária"' },
                        { time: '2024-01-20T14:20:00Z', description: 'Bruno Santos completou "Algoritmos de Ordenação"' },
                        { time: '2024-01-20T10:15:00Z', description: 'Nova atividade "Fibonacci Dinâmico" foi criada' },
                        { time: '2024-01-19T16:45:00Z', description: 'Carlos Oliveira obteve nota 95 em "Big O Notation"' }
                    ],
                    alerts: [
                        { type: 'warning', message: '3 alunos não enviaram atividades da semana passada' },
                        { type: 'success', message: '15 submissões foram corrigidas automaticamente' },
                        { type: 'alert', message: '2 atividades têm prazo de entrega amanhã' }
                    ]
                };

                // Inicializar com dados de exemplo
                allStudents = sampleData.students;
                updateDashboard();

                function updateDashboard() {
                    // Atualizar estatísticas
                    document.getElementById('totalStudents').textContent = allStudents.length;
                    document.getElementById('totalActivities').textContent = '12';
                    document.getElementById('totalSubmissions').textContent = '156';

                    const avgPoints = allStudents.length > 0
                        ? Math.round(allStudents.reduce((sum, s) => sum + (s.total_points || 0), 0) / allStudents.length)
                        : 0;
                    document.getElementById('averageGrade').textContent = Math.round(avgPoints / 10);

                    // Exibir alunos
                    displayStudents();

                    // Exibir atividades recentes
                    displayRecentActivities();

                    // Exibir alertas
                    displayAlerts();
                }

                function displayStudents() {
                    const grid = document.getElementById('studentsGrid');

                    grid.innerHTML = allStudents.map(student => \`
                        <div class="student-card">
                            <div class="student-header">
                                <div class="student-avatar">\${student.name.charAt(0)}</div>
                                <div class="student-info">
                                    <div class="student-name">\${student.name}</div>
                                    <div class="student-course">\${student.course}</div>
                                </div>
                            </div>

                            <div class="student-stats">
                                <div class="stat-item">
                                    <div class="stat-value">\${student.total_points || 0}</div>
                                    <div class="stat-name">Pontos</div>
                                </div>
                                <div class="stat-item">
                                    <div class="stat-value">\${student.completed_activities || 0}</div>
                                    <div class="stat-name">Atividades</div>
                                </div>
                                <div class="stat-item">
                                    <div class="stat-value">\${student.semester}º</div>
                                    <div class="stat-name">Semestre</div>
                                </div>
                            </div>

                            <div class="level-badge">\${student.level}</div>

                            <div class="progress-bar">
                                <div class="progress-fill" style="width: \${Math.min((student.total_points || 0) / 10, 100)}%"></div>
                            </div>
                            <small>Progresso geral: \${Math.min(Math.round((student.total_points || 0) / 10), 100)}%</small>
                        </div>
                    \`).join('');
                }

                function displayRecentActivities() {
                    const container = document.getElementById('recentActivities');

                    container.innerHTML = sampleData.recentActivities.map(activity => \`
                        <div class="activity-item">
                            <div class="activity-time">\${new Date(activity.time).toLocaleString('pt-BR')}</div>
                            <div class="activity-description">\${activity.description}</div>
                        </div>
                    \`).join('');
                }

                function displayAlerts() {
                    const container = document.getElementById('alerts');

                    container.innerHTML = sampleData.alerts.map(alert => \`
                        <div class="activity-item \${alert.type}-card">
                            <div class="activity-description">
                                \${alert.type === 'warning' ? '⚠️' : alert.type === 'success' ? '✅' : '🚨'}
                                \${alert.message}
                            </div>
                        </div>
                    \`).join('');
                }

                // Escutar mensagens do VS Code
                window.addEventListener('message', event => {
                    const message = event.data;

                    switch (message.command) {
                        case 'dashboardDataLoaded':
                            allStudents = message.students;
                            updateDashboard();
                            break;
                    }
                });
            </script>
        </body>
        </html>
        `;
    }

    /**
     * ➕ Criar Atividade (Professor)
     */
    static getCreateActivityHTML() {
        return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Criar Nova Atividade</title>
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: #fff;
                    line-height: 1.6;
                    min-height: 100vh;
                }
                .header {
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(20px);
                    padding: 30px;
                    text-align: center;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
                }
                .title {
                    font-size: 2.5rem;
                    font-weight: 700;
                    margin-bottom: 10px;
                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }
                .container {
                    max-width: 800px;
                    margin: 0 auto;
                    padding: 20px;
                }
                .form-card {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 15px;
                    padding: 30px;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    backdrop-filter: blur(20px);
                }
                .form-group {
                    margin-bottom: 25px;
                }
                .form-label {
                    display: block;
                    margin-bottom: 8px;
                    font-weight: 600;
                    color: #ffa726;
                    font-size: 1rem;
                }
                .form-input, .form-textarea, .form-select {
                    width: 100%;
                    padding: 15px;
                    background: rgba(255, 255, 255, 0.1);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    border-radius: 10px;
                    color: #fff;
                    font-size: 1rem;
                    font-family: inherit;
                    transition: all 0.3s ease;
                }
                .form-input::placeholder, .form-textarea::placeholder {
                    color: rgba(255, 255, 255, 0.6);
                }
                .form-input:focus, .form-textarea:focus, .form-select:focus {
                    outline: none;
                    border-color: #ffa726;
                    background: rgba(255, 255, 255, 0.15);
                    box-shadow: 0 0 0 2px rgba(255, 167, 38, 0.3);
                }
                .form-textarea {
                    min-height: 120px;
                    resize: vertical;
                }
                .form-row {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 20px;
                }
                .difficulty-options {
                    display: flex;
                    gap: 15px;
                    margin-top: 10px;
                }
                .difficulty-option {
                    flex: 1;
                    padding: 15px;
                    background: rgba(255, 255, 255, 0.1);
                    border: 2px solid rgba(255, 255, 255, 0.2);
                    border-radius: 10px;
                    text-align: center;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }
                .difficulty-option:hover {
                    background: rgba(255, 255, 255, 0.15);
                }
                .difficulty-option.selected {
                    border-color: #ffa726;
                    background: rgba(255, 167, 38, 0.2);
                }
                .difficulty-label {
                    font-weight: 600;
                    margin-bottom: 5px;
                }
                .difficulty-description {
                    font-size: 0.9rem;
                    opacity: 0.8;
                }
                .test-cases-section {
                    background: rgba(255, 255, 255, 0.05);
                    border-radius: 10px;
                    padding: 20px;
                    margin-top: 15px;
                }
                .test-case {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 8px;
                    padding: 15px;
                    margin-bottom: 15px;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                }
                .test-case-header {
                    display: flex;
                    justify-content: between;
                    align-items: center;
                    margin-bottom: 10px;
                }
                .test-case-title {
                    font-weight: 600;
                    color: #ffa726;
                }
                .remove-test-btn {
                    background: rgba(244, 67, 54, 0.3);
                    border: 1px solid #f44336;
                    color: #fff;
                    border-radius: 50%;
                    width: 30px;
                    height: 30px;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.3s ease;
                }
                .remove-test-btn:hover {
                    background: rgba(244, 67, 54, 0.5);
                }
                .test-inputs {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 15px;
                }
                .btn {
                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                    color: white;
                    border: none;
                    padding: 15px 30px;
                    border-radius: 25px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    font-size: 1rem;
                    margin: 5px;
                }
                .btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
                }
                .btn-secondary {
                    background: rgba(255, 255, 255, 0.1);
                    border: 1px solid rgba(255, 255, 255, 0.3);
                }
                .btn-add {
                    background: rgba(76, 175, 80, 0.3);
                    border: 1px solid #4caf50;
                }
                .form-actions {
                    display: flex;
                    gap: 15px;
                    justify-content: center;
                    margin-top: 30px;
                }
                .preview-section {
                    background: rgba(255, 255, 255, 0.05);
                    border-radius: 10px;
                    padding: 20px;
                    margin-top: 20px;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                }
                .code-template {
                    background: rgba(0, 0, 0, 0.3);
                    border-radius: 8px;
                    padding: 15px;
                    font-family: 'Courier New', monospace;
                    font-size: 0.9rem;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    color: #fff;
                    min-height: 150px;
                }
                @media (max-width: 768px) {
                    .form-row {
                        grid-template-columns: 1fr;
                    }
                    .difficulty-options {
                        flex-direction: column;
                    }
                    .test-inputs {
                        grid-template-columns: 1fr;
                    }
                }
            </style>
        </head>
        <body>
            <div class="header">
                <h1 class="title">➕ Criar Nova Atividade</h1>
                <p>Desenvolva atividades desafiadoras para seus alunos</p>
            </div>

            <div class="container">
                <div class="form-card">
                    <form id="activityForm">
                        <div class="form-group">
                            <label class="form-label">Título da Atividade</label>
                            <input type="text" class="form-input" id="title" placeholder="Ex: Implementar Busca Binária" required>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Descrição</label>
                            <textarea class="form-textarea" id="description" placeholder="Descreva o problema que os alunos devem resolver..." required></textarea>
                        </div>

                        <div class="form-row">
                            <div class="form-group">
                                <label class="form-label">Categoria</label>
                                <select class="form-select" id="category" required>
                                    <option value="">Selecione uma categoria</option>
                                    <option value="sorting">Algoritmos de Ordenação</option>
                                    <option value="searching">Algoritmos de Busca</option>
                                    <option value="dynamic-programming">Programação Dinâmica</option>
                                    <option value="graphs">Algoritmos em Grafos</option>
                                    <option value="trees">Estruturas de Árvores</option>
                                    <option value="complexity">Análise de Complexidade</option>
                                </select>
                            </div>

                            <div class="form-group">
                                <label class="form-label">Tópico</label>
                                <input type="text" class="form-input" id="topic" placeholder="Ex: Big O Notation" required>
                            </div>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Nível de Dificuldade</label>
                            <div class="difficulty-options">
                                <div class="difficulty-option" onclick="selectDifficulty('easy')">
                                    <div class="difficulty-label">🟢 Fácil</div>
                                    <div class="difficulty-description">Conceitos básicos</div>
                                </div>
                                <div class="difficulty-option" onclick="selectDifficulty('medium')">
                                    <div class="difficulty-label">🟡 Médio</div>
                                    <div class="difficulty-description">Aplicação prática</div>
                                </div>
                                <div class="difficulty-option" onclick="selectDifficulty('hard')">
                                    <div class="difficulty-label">🔴 Difícil</div>
                                    <div class="difficulty-description">Desafio avançado</div>
                                </div>
                            </div>
                            <input type="hidden" id="difficulty" required>
                        </div>

                        <div class="form-row">
                            <div class="form-group">
                                <label class="form-label">Pontuação</label>
                                <input type="number" class="form-input" id="points" min="1" max="100" placeholder="Ex: 25" required>
                            </div>

                            <div class="form-group">
                                <label class="form-label">Tempo Limite (minutos)</label>
                                <input type="number" class="form-input" id="timeLimit" min="5" max="180" placeholder="Ex: 60" required>
                            </div>
                        </div>

                        <div class="form-row">
                            <div class="form-group">
                                <label class="form-label">Data de Entrega</label>
                                <input type="datetime-local" class="form-input" id="dueDate" required>
                            </div>

                            <div class="form-group">
                                <label class="form-label">Complexidade Esperada</label>
                                <select class="form-select" id="expectedComplexity">
                                    <option value="O(1)">O(1) - Constante</option>
                                    <option value="O(log n)">O(log n) - Logarítmica</option>
                                    <option value="O(n)">O(n) - Linear</option>
                                    <option value="O(n log n)">O(n log n) - Linearítmica</option>
                                    <option value="O(n²)">O(n²) - Quadrática</option>
                                    <option value="O(n³)">O(n³) - Cúbica</option>
                                    <option value="O(2^n)">O(2^n) - Exponencial</option>
                                </select>
                            </div>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Template de Código (opcional)</label>
                            <textarea class="code-template" id="codeTemplate" placeholder="// Template inicial para os alunos
function seuAlgoritmo(parametros) {
    // Implemente sua solução aqui
    return resultado;
}"></textarea>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Casos de Teste</label>
                            <div class="test-cases-section">
                                <div id="testCases">
                                    <!-- Casos de teste serão adicionados aqui -->
                                </div>
                                <button type="button" class="btn btn-add" onclick="addTestCase()">
                                    ➕ Adicionar Caso de Teste
                                </button>
                            </div>
                        </div>

                        <div class="preview-section">
                            <h3>📋 Prévia da Atividade</h3>
                            <div id="activityPreview">
                                <p>Preencha os campos acima para ver a prévia da atividade.</p>
                            </div>
                        </div>

                        <div class="form-actions">
                            <button type="button" class="btn btn-secondary" onclick="previewActivity()">
                                👁️ Prévia
                            </button>
                            <button type="submit" class="btn">
                                ✅ Criar Atividade
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <script>
                const vscode = acquireVsCodeApi();
                let testCaseCounter = 0;
                let selectedDifficulty = '';

                // Inicializar
                addTestCase(); // Adicionar primeiro caso de teste

                function selectDifficulty(difficulty) {
                    // Remover seleção anterior
                    document.querySelectorAll('.difficulty-option').forEach(option => {
                        option.classList.remove('selected');
                    });

                    // Selecionar nova dificuldade
                    event.currentTarget.classList.add('selected');
                    selectedDifficulty = difficulty;
                    document.getElementById('difficulty').value = difficulty;

                    updatePreview();
                }

                function addTestCase() {
                    testCaseCounter++;
                    const testCasesContainer = document.getElementById('testCases');

                    const testCaseHTML = \`
                        <div class="test-case" id="testCase\${testCaseCounter}">
                            <div class="test-case-header">
                                <span class="test-case-title">Caso de Teste \${testCaseCounter}</span>
                                <button type="button" class="remove-test-btn" onclick="removeTestCase(\${testCaseCounter})">
                                    ✕
                                </button>
                            </div>
                            <div class="test-inputs">
                                <div>
                                    <label class="form-label">Entrada</label>
                                    <textarea class="form-input" name="testInput\${testCaseCounter}"
                                            placeholder="Ex: [1, 2, 3, 4, 5]" onchange="updatePreview()"></textarea>
                                </div>
                                <div>
                                    <label class="form-label">Saída Esperada</label>
                                    <textarea class="form-input" name="testOutput\${testCaseCounter}"
                                            placeholder="Ex: [1, 2, 3, 4, 5]" onchange="updatePreview()"></textarea>
                                </div>
                            </div>
                        </div>
                    \`;

                    testCasesContainer.insertAdjacentHTML('beforeend', testCaseHTML);
                    updatePreview();
                }

                function removeTestCase(id) {
                    const testCase = document.getElementById(\`testCase\${id}\`);
                    if (testCase) {
                        testCase.remove();
                        updatePreview();
                    }
                }

                function updatePreview() {
                    const preview = document.getElementById('activityPreview');
                    const title = document.getElementById('title').value;
                    const description = document.getElementById('description').value;
                    const category = document.getElementById('category').value;
                    const points = document.getElementById('points').value;
                    const timeLimit = document.getElementById('timeLimit').value;

                    if (!title && !description) {
                        preview.innerHTML = '<p>Preencha os campos acima para ver a prévia da atividade.</p>';
                        return;
                    }

                    preview.innerHTML = \`
                        <h4>\${title || 'Título da Atividade'}</h4>
                        <p><strong>Categoria:</strong> \${category || 'Não definida'}</p>
                        <p><strong>Dificuldade:</strong> \${selectedDifficulty ? selectedDifficulty.charAt(0).toUpperCase() + selectedDifficulty.slice(1) : 'Não definida'}</p>
                        <p><strong>Pontuação:</strong> \${points || '0'} pontos</p>
                        <p><strong>Tempo:</strong> \${timeLimit || '0'} minutos</p>
                        <div style="margin-top: 15px;">
                            <strong>Descrição:</strong>
                            <p style="margin-top: 5px;">\${description || 'Sem descrição'}</p>
                        </div>
                    \`;
                }

                function previewActivity() {
                    updatePreview();
                    document.getElementById('activityPreview').scrollIntoView({ behavior: 'smooth' });
                }

                // Adicionar listeners para atualizar preview
                document.querySelectorAll('#title, #description, #category, #points, #timeLimit').forEach(input => {
                    input.addEventListener('input', updatePreview);
                });

                // Submeter formulário
                document.getElementById('activityForm').addEventListener('submit', function(e) {
                    e.preventDefault();

                    if (!selectedDifficulty) {
                        alert('Por favor, selecione um nível de dificuldade.');
                        return;
                    }

                    // Coletar casos de teste
                    const testCases = [];
                    document.querySelectorAll('.test-case').forEach((testCase, index) => {
                        const inputs = testCase.querySelectorAll('textarea');
                        if (inputs.length >= 2 && inputs[0].value && inputs[1].value) {
                            testCases.push({
                                input: inputs[0].value,
                                expectedOutput: inputs[1].value
                            });
                        }
                    });

                    const activityData = {
                        title: document.getElementById('title').value,
                        description: document.getElementById('description').value,
                        category: document.getElementById('category').value,
                        topic: document.getElementById('topic').value,
                        difficulty: selectedDifficulty,
                        points: parseInt(document.getElementById('points').value),
                        timeLimit: parseInt(document.getElementById('timeLimit').value),
                        dueDate: document.getElementById('dueDate').value,
                        expectedComplexity: document.getElementById('expectedComplexity').value,
                        codeTemplate: document.getElementById('codeTemplate').value,
                        testCases: testCases
                    };

                    // Validações
                    if (testCases.length === 0) {
                        alert('Por favor, adicione pelo menos um caso de teste.');
                        return;
                    }

                    // Enviar para VS Code
                    vscode.postMessage({
                        command: 'createActivity',
                        data: activityData
                    });
                });

                // Escutar mensagens do VS Code
                window.addEventListener('message', event => {
                    const message = event.data;

                    switch (message.command) {
                        case 'createError':
                            alert('❌ Erro ao criar atividade: ' + message.error);
                            break;
                    }
                });

                // Definir data mínima como hoje
                const tomorrow = new Date();
                tomorrow.setDate(tomorrow.getDate() + 1);
                document.getElementById('dueDate').min = tomorrow.toISOString().slice(0, 16);
            </script>
        </body>
        </html>
        `;
    }

    /**
     * Placeholder methods for remaining functionality
     */
    static getTeacherActivitiesHTML(activities) {
        return '<html><body><h1>Teacher Activities HTML será implementado</h1></body></html>';
    }

    static getGradeSubmissionsHTML() {
        return '<html><body><h1>Grade Submissions HTML será implementado</h1></body></html>';
    }

    static getManageStudentsHTML(students) {
        return '<html><body><h1>Manage Students HTML será implementado</h1></body></html>';
    }

    static getStudentPerformanceHTML(students) {
        return '<html><body><h1>Student Performance HTML será implementado</h1></body></html>';
    }

    static getGeneralStatsHTML(students, activities, submissions, stats) {
        return `
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>📊 Estatísticas Gerais - Sistema Educacional</title>
            <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }

                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: #ffffff;
                    min-height: 100vh;
                    padding: 20px;
                }

                .container {
                    max-width: 1400px;
                    margin: 0 auto;
                }

                .header {
                    text-align: center;
                    margin-bottom: 30px;
                    padding: 30px;
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 20px;
                    backdrop-filter: blur(10px);
                }

                .header h1 {
                    font-size: 2.8rem;
                    margin-bottom: 10px;
                    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
                }

                .header p {
                    font-size: 1.2rem;
                    opacity: 0.9;
                }

                .stats-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 25px;
                    margin-bottom: 30px;
                }

                .stat-card {
                    background: rgba(255, 255, 255, 0.15);
                    backdrop-filter: blur(10px);
                    border-radius: 20px;
                    padding: 25px;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    transition: all 0.3s ease;
                    position: relative;
                    overflow: hidden;
                }

                .stat-card::before {
                    content: '';
                    position: absolute;
                    top: -50%;
                    left: -50%;
                    width: 200%;
                    height: 200%;
                    background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent);
                    transform: rotate(45deg);
                    animation: shimmer 3s linear infinite;
                }

                @keyframes shimmer {
                    0% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
                    100% { transform: translateX(100%) translateY(100%) rotate(45deg); }
                }

                .stat-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
                }

                .stat-header {
                    display: flex;
                    align-items: center;
                    margin-bottom: 15px;
                }

                .stat-icon {
                    font-size: 2.5rem;
                    margin-right: 15px;
                }

                .stat-title {
                    font-size: 1.3rem;
                    font-weight: 600;
                }

                .stat-value {
                    font-size: 3rem;
                    font-weight: bold;
                    margin-bottom: 10px;
                    background: linear-gradient(45deg, #ffd89b, #19547b);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .stat-description {
                    font-size: 0.9rem;
                    opacity: 0.8;
                }

                .chart-container {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 20px;
                    padding: 25px;
                    margin-bottom: 30px;
                    backdrop-filter: blur(10px);
                }

                .chart-title {
                    font-size: 1.5rem;
                    margin-bottom: 20px;
                    text-align: center;
                    font-weight: 600;
                }

                .charts-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
                    gap: 30px;
                    margin-bottom: 30px;
                }

                .top-performers {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 20px;
                    padding: 25px;
                    margin-bottom: 30px;
                }

                .performer-item {
                    display: flex;
                    align-items: center;
                    padding: 15px;
                    margin-bottom: 10px;
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 15px;
                    transition: all 0.3s ease;
                }

                .performer-item:hover {
                    background: rgba(255, 255, 255, 0.2);
                    transform: translateX(10px);
                }

                .performer-rank {
                    font-size: 1.5rem;
                    font-weight: bold;
                    margin-right: 15px;
                    min-width: 40px;
                }

                .performer-info {
                    flex-grow: 1;
                }

                .performer-name {
                    font-weight: 600;
                    margin-bottom: 5px;
                }

                .performer-details {
                    font-size: 0.9rem;
                    opacity: 0.8;
                }

                .performer-points {
                    font-size: 1.2rem;
                    font-weight: bold;
                    color: #ffd700;
                }

                .trends-section {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 20px;
                    margin-bottom: 30px;
                }

                .trend-card {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 15px;
                    padding: 20px;
                    text-align: center;
                }

                .trend-percentage {
                    font-size: 2rem;
                    font-weight: bold;
                    margin-bottom: 10px;
                }

                .trend-positive {
                    color: #4caf50;
                }

                .trend-neutral {
                    color: #ffc107;
                }

                .course-progress {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 20px;
                    padding: 25px;
                    margin-bottom: 30px;
                }

                .course-item {
                    padding: 15px;
                    margin-bottom: 15px;
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 10px;
                }

                .course-header {
                    display: flex;
                    justify-content: between;
                    align-items: center;
                    margin-bottom: 10px;
                }

                .course-name {
                    font-weight: 600;
                    font-size: 1.1rem;
                }

                .course-stats {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
                    gap: 10px;
                    font-size: 0.9rem;
                    opacity: 0.9;
                }

                .refresh-btn {
                    background: linear-gradient(45deg, #667eea, #764ba2);
                    color: white;
                    border: none;
                    padding: 15px 30px;
                    border-radius: 25px;
                    font-size: 1.1rem;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    margin: 20px auto;
                    display: block;
                }

                .refresh-btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
                }

                .popular-activities {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 20px;
                    padding: 25px;
                    margin-bottom: 30px;
                }

                .activity-item {
                    display: flex;
                    justify-content: between;
                    align-items: center;
                    padding: 12px;
                    margin-bottom: 10px;
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 10px;
                }

                .activity-info {
                    flex-grow: 1;
                }

                .activity-title {
                    font-weight: 600;
                    margin-bottom: 5px;
                }

                .activity-meta {
                    font-size: 0.85rem;
                    opacity: 0.8;
                }

                .activity-submissions {
                    background: rgba(255, 255, 255, 0.2);
                    padding: 8px 12px;
                    border-radius: 15px;
                    font-weight: 600;
                }

                @media (max-width: 768px) {
                    .charts-grid {
                        grid-template-columns: 1fr;
                    }

                    .stats-grid {
                        grid-template-columns: 1fr;
                    }

                    .header h1 {
                        font-size: 2rem;
                    }
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>📊 Estatísticas Gerais</h1>
                    <p>Visão completa da plataforma educacional</p>
                </div>

                <!-- Estatísticas Gerais -->
                <div class="stats-grid">
                    <div class="stat-card">
                        <div class="stat-header">
                            <div class="stat-icon">👥</div>
                            <div class="stat-title">Total de Estudantes</div>
                        </div>
                        <div class="stat-value">${stats.overview.totalStudents}</div>
                        <div class="stat-description">Estudantes cadastrados na plataforma</div>
                    </div>

                    <div class="stat-card">
                        <div class="stat-header">
                            <div class="stat-icon">📚</div>
                            <div class="stat-title">Atividades Criadas</div>
                        </div>
                        <div class="stat-value">${stats.overview.totalActivities}</div>
                        <div class="stat-description">Atividades disponíveis no sistema</div>
                    </div>

                    <div class="stat-card">
                        <div class="stat-header">
                            <div class="stat-icon">📝</div>
                            <div class="stat-title">Submissões Totais</div>
                        </div>
                        <div class="stat-value">${stats.overview.totalSubmissions}</div>
                        <div class="stat-description">Soluções enviadas pelos estudantes</div>
                    </div>

                    <div class="stat-card">
                        <div class="stat-header">
                            <div class="stat-icon">🎯</div>
                            <div class="stat-title">Taxa de Aprovação</div>
                        </div>
                        <div class="stat-value">${stats.overview.passRate}%</div>
                        <div class="stat-description">Porcentagem de submissões aprovadas</div>
                    </div>

                    <div class="stat-card">
                        <div class="stat-header">
                            <div class="stat-icon">⭐</div>
                            <div class="stat-title">Pontuação Média</div>
                        </div>
                        <div class="stat-value">${stats.overview.avgScore}</div>
                        <div class="stat-description">Média das pontuações dos estudantes</div>
                    </div>

                    <div class="stat-card">
                        <div class="stat-header">
                            <div class="stat-icon">🔥</div>
                            <div class="stat-title">Estudantes Ativos</div>
                        </div>
                        <div class="stat-value">${stats.overview.activeStudents}</div>
                        <div class="stat-description">Ativos na última semana</div>
                    </div>
                </div>

                <!-- Tendências de Crescimento -->
                <div class="chart-container">
                    <h2 class="chart-title">📈 Tendências de Crescimento</h2>
                    <div class="trends-section">
                        <div class="trend-card">
                            <div class="trend-percentage trend-positive">+${stats.trends.weeklyGrowth}%</div>
                            <div>Crescimento Semanal</div>
                        </div>
                        <div class="trend-card">
                            <div class="trend-percentage trend-positive">+${stats.trends.monthlyGrowth}%</div>
                            <div>Crescimento Mensal</div>
                        </div>
                        <div class="trend-card">
                            <div class="trend-percentage trend-neutral">${stats.activity.submissionsThisWeek}</div>
                            <div>Submissões esta Semana</div>
                        </div>
                        <div class="trend-card">
                            <div class="trend-percentage trend-neutral">${stats.activity.submissionsThisMonth}</div>
                            <div>Submissões este Mês</div>
                        </div>
                    </div>
                </div>

                <!-- Gráficos -->
                <div class="charts-grid">
                    <div class="chart-container">
                        <h3 class="chart-title">📊 Atividades por Dificuldade</h3>
                        <canvas id="difficultyChart" width="400" height="300"></canvas>
                    </div>

                    <div class="chart-container">
                        <h3 class="chart-title">🎯 Distribuição de Pontuações</h3>
                        <canvas id="scoresChart" width="400" height="300"></canvas>
                    </div>
                </div>

                <!-- Top Performers -->
                <div class="top-performers">
                    <h2 class="chart-title">🏆 Top Performers</h2>
                    ${stats.performance.topStudents.map((student, index) => `
                        <div class="performer-item">
                            <div class="performer-rank">${this.getRankIcon(index + 1)}</div>
                            <div class="performer-info">
                                <div class="performer-name">${student.name}</div>
                                <div class="performer-details">
                                    ${student.course} • ${student.completed_activities} atividades • Nível ${student.level}
                                </div>
                            </div>
                            <div class="performer-points">${student.total_points} pts</div>
                        </div>
                    `).join('')}
                </div>

                <!-- Atividades Populares -->
                <div class="popular-activities">
                    <h2 class="chart-title">🔥 Atividades Mais Populares</h2>
                    ${stats.performance.popularActivities.map((activity, index) => `
                        <div class="activity-item">
                            <div class="activity-info">
                                <div class="activity-title">${activity.title}</div>
                                <div class="activity-meta">
                                    ${activity.difficulty} • ${activity.category} • ${activity.points} pontos
                                </div>
                            </div>
                            <div class="activity-submissions">${activity.submissionCount} submissões</div>
                        </div>
                    `).join('')}
                </div>

                <!-- Progresso por Curso -->
                <div class="course-progress">
                    <h2 class="chart-title">🎓 Progresso por Curso</h2>
                    ${Object.entries(stats.performance.courseProgress).map(([course, data]) => `
                        <div class="course-item">
                            <div class="course-header">
                                <div class="course-name">${course}</div>
                            </div>
                            <div class="course-stats">
                                <div>👥 ${data.totalStudents} estudantes</div>
                                <div>⭐ ${data.avgPoints} pontos médios</div>
                                <div>📚 ${data.avgCompletedActivities} atividades médias</div>
                            </div>
                        </div>
                    `).join('')}
                </div>

                <button class="refresh-btn" onclick="location.reload()">
                    🔄 Atualizar Estatísticas
                </button>
            </div>

            <script>
                // Gráfico de Atividades por Dificuldade
                const difficultyCtx = document.getElementById('difficultyChart').getContext('2d');
                new Chart(difficultyCtx, {
                    type: 'doughnut',
                    data: {
                        labels: ['Iniciante', 'Intermediário', 'Avançado', 'Expert'],
                        datasets: [{
                            data: [
                                ${stats.activity.activitiesByDifficulty.Beginner},
                                ${stats.activity.activitiesByDifficulty.Intermediate},
                                ${stats.activity.activitiesByDifficulty.Advanced},
                                ${stats.activity.activitiesByDifficulty.Expert}
                            ],
                            backgroundColor: [
                                '#4CAF50',
                                '#FFC107',
                                '#FF9800',
                                '#F44336'
                            ],
                            borderWidth: 3,
                            borderColor: 'rgba(255, 255, 255, 0.3)'
                        }]
                    },
                    options: {
                        responsive: true,
                        plugins: {
                            legend: {
                                position: 'bottom',
                                labels: {
                                    color: 'white',
                                    padding: 20,
                                    font: {
                                        size: 14
                                    }
                                }
                            }
                        }
                    }
                });

                // Gráfico de Distribuição de Pontuações
                const scoresCtx = document.getElementById('scoresChart').getContext('2d');
                const scoreDistribution = ${JSON.stringify(this.calculateScoreDistribution(students))};

                new Chart(scoresCtx, {
                    type: 'bar',
                    data: {
                        labels: ['0-20', '21-40', '41-60', '61-80', '81-100'],
                        datasets: [{
                            label: 'Número de Estudantes',
                            data: scoreDistribution,
                            backgroundColor: 'rgba(102, 126, 234, 0.8)',
                            borderColor: 'rgba(102, 126, 234, 1)',
                            borderWidth: 2,
                            borderRadius: 8
                        }]
                    },
                    options: {
                        responsive: true,
                        plugins: {
                            legend: {
                                labels: {
                                    color: 'white',
                                    font: {
                                        size: 14
                                    }
                                }
                            }
                        },
                        scales: {
                            y: {
                                beginAtZero: true,
                                ticks: {
                                    color: 'white'
                                },
                                grid: {
                                    color: 'rgba(255, 255, 255, 0.1)'
                                }
                            },
                            x: {
                                ticks: {
                                    color: 'white'
                                },
                                grid: {
                                    color: 'rgba(255, 255, 255, 0.1)'
                                }
                            }
                        }
                    }
                });
            </script>
        </body>
        </html>
        `;
    }

    static getRankIcon(position) {
        const icons = {
            1: '🥇',
            2: '🥈',
            3: '🥉'
        };
        return icons[position] || `#${position}`;
    }

    static calculateScoreDistribution(students) {
        const distribution = [0, 0, 0, 0, 0];

        students.forEach(student => {
            const points = student.total_points || 0;
            if (points <= 20) distribution[0]++;
            else if (points <= 40) distribution[1]++;
            else if (points <= 60) distribution[2]++;
            else if (points <= 80) distribution[3]++;
            else distribution[4]++;
        });

        return distribution;
    }

    static getClassRankingHTML(students, rankings, activities) {
        return `
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>🏆 Ranking da Turma - Sistema Educacional</title>
            <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }

                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: #ffffff;
                    min-height: 100vh;
                    padding: 20px;
                }

                .container {
                    max-width: 1400px;
                    margin: 0 auto;
                }

                .header {
                    text-align: center;
                    margin-bottom: 30px;
                    padding: 30px;
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 20px;
                    backdrop-filter: blur(10px);
                }

                .header h1 {
                    font-size: 2.8rem;
                    margin-bottom: 10px;
                    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
                }

                .controls {
                    display: flex;
                    justify-content: center;
                    gap: 15px;
                    margin-bottom: 30px;
                    flex-wrap: wrap;
                }

                .control-btn {
                    background: rgba(255, 255, 255, 0.2);
                    color: white;
                    border: none;
                    padding: 12px 20px;
                    border-radius: 25px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    font-weight: 600;
                }

                .control-btn:hover, .control-btn.active {
                    background: rgba(255, 255, 255, 0.3);
                    transform: translateY(-2px);
                }

                .rankings-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
                    gap: 25px;
                    margin-bottom: 30px;
                }

                .ranking-section {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 20px;
                    padding: 25px;
                    backdrop-filter: blur(10px);
                }

                .ranking-title {
                    font-size: 1.5rem;
                    margin-bottom: 20px;
                    text-align: center;
                    font-weight: 600;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 10px;
                }

                .ranking-list {
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                }

                .student-item {
                    display: flex;
                    align-items: center;
                    padding: 15px;
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 15px;
                    transition: all 0.3s ease;
                    cursor: pointer;
                    position: relative;
                    overflow: hidden;
                }

                .student-item:hover {
                    background: rgba(255, 255, 255, 0.2);
                    transform: translateX(5px);
                }

                .student-rank {
                    font-size: 1.5rem;
                    font-weight: bold;
                    margin-right: 15px;
                    min-width: 40px;
                    text-align: center;
                }

                .rank-1 { color: #FFD700; }
                .rank-2 { color: #C0C0C0; }
                .rank-3 { color: #CD7F32; }

                .student-avatar {
                    width: 50px;
                    height: 50px;
                    border-radius: 50%;
                    background: linear-gradient(45deg, #667eea, #764ba2);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 1.5rem;
                    margin-right: 15px;
                    border: 3px solid rgba(255, 255, 255, 0.3);
                }

                .student-info {
                    flex-grow: 1;
                }

                .student-name {
                    font-weight: 600;
                    font-size: 1.1rem;
                    margin-bottom: 5px;
                }

                .student-details {
                    font-size: 0.9rem;
                    opacity: 0.8;
                    display: flex;
                    gap: 15px;
                    flex-wrap: wrap;
                }

                .student-value {
                    font-size: 1.2rem;
                    font-weight: bold;
                    color: #ffd700;
                    min-width: 80px;
                    text-align: right;
                }

                .badges {
                    display: flex;
                    gap: 5px;
                    margin-top: 8px;
                    flex-wrap: wrap;
                }

                .badge {
                    padding: 4px 8px;
                    border-radius: 12px;
                    font-size: 0.75rem;
                    font-weight: 600;
                    color: white;
                    display: flex;
                    align-items: center;
                    gap: 3px;
                }

                .streak-indicator {
                    position: absolute;
                    top: 10px;
                    right: 10px;
                    background: #ff6b6b;
                    color: white;
                    padding: 4px 8px;
                    border-radius: 10px;
                    font-size: 0.8rem;
                    font-weight: bold;
                }

                .actions {
                    margin-top: 30px;
                    text-align: center;
                    display: flex;
                    justify-content: center;
                    gap: 15px;
                    flex-wrap: wrap;
                }

                .action-btn {
                    background: linear-gradient(45deg, #667eea, #764ba2);
                    color: white;
                    border: none;
                    padding: 15px 25px;
                    border-radius: 25px;
                    font-size: 1rem;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }

                .action-btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
                }

                .statistics-summary {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 20px;
                    padding: 25px;
                    margin-bottom: 30px;
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 20px;
                }

                .stat-item {
                    text-align: center;
                    padding: 15px;
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 15px;
                }

                .stat-value {
                    font-size: 2rem;
                    font-weight: bold;
                    color: #ffd700;
                    margin-bottom: 5px;
                }

                .stat-label {
                    font-size: 0.9rem;
                    opacity: 0.8;
                }

                .progress-visualization {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 20px;
                    padding: 25px;
                    margin-bottom: 30px;
                }

                .chart-container {
                    height: 300px;
                    margin-top: 20px;
                }

                @media (max-width: 768px) {
                    .rankings-grid {
                        grid-template-columns: 1fr;
                    }

                    .controls {
                        flex-direction: column;
                        align-items: center;
                    }

                    .actions {
                        flex-direction: column;
                        align-items: center;
                    }

                    .student-details {
                        flex-direction: column;
                        gap: 5px;
                    }
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🏆 Ranking da Turma</h1>
                    <p>Acompanhe o desempenho e progresso dos estudantes</p>
                </div>

                <!-- Estatísticas Resumidas -->
                <div class="statistics-summary">
                    <div class="stat-item">
                        <div class="stat-value">${students.length}</div>
                        <div class="stat-label">Total de Estudantes</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value">${rankings.byPoints[0]?.total_points || 0}</div>
                        <div class="stat-label">Maior Pontuação</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value">${Math.round(students.reduce((acc, s) => acc + (s.averageScore || 0), 0) / students.length) || 0}</div>
                        <div class="stat-label">Média da Turma</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value">${activities.length}</div>
                        <div class="stat-label">Atividades Disponíveis</div>
                    </div>
                </div>

                <!-- Controles de Visualização -->
                <div class="controls">
                    <button class="control-btn active" onclick="showRanking('byPoints')">🏆 Por Pontos</button>
                    <button class="control-btn" onclick="showRanking('byCompletedActivities')">📚 Por Atividades</button>
                    <button class="control-btn" onclick="showRanking('byAverageScore')">⭐ Por Média</button>
                    <button class="control-btn" onclick="showRanking('byStreak')">🔥 Por Sequência</button>
                    <button class="control-btn" onclick="showRanking('byLevel')">📈 Por Nível</button>
                </div>

                <!-- Rankings -->
                <div class="rankings-grid">
                    <!-- Ranking por Pontos -->
                    <div class="ranking-section" id="ranking-byPoints">
                        <h3 class="ranking-title">🏆 Ranking por Pontos</h3>
                        <div class="ranking-list">
                            ${rankings.byPoints.slice(0, 10).map((student, index) => `
                                <div class="student-item" onclick="viewStudentDetails('${student.id}')">
                                    <div class="student-rank rank-${index + 1 <= 3 ? index + 1 : ''}">${this.getRankIcon(index + 1)}</div>
                                    <div class="student-avatar">${student.name.charAt(0).toUpperCase()}</div>
                                    <div class="student-info">
                                        <div class="student-name">${student.name}</div>
                                        <div class="student-details">
                                            <span>📚 ${student.course}</span>
                                            <span>🎯 ${student.completed_activities || 0} atividades</span>
                                            <span>📊 Nível ${student.level}</span>
                                        </div>
                                        <div class="badges">
                                            ${(student.badges || []).map(badge =>
                                                `<span class="badge" style="background-color: ${badge.color}">${badge.icon} ${badge.name}</span>`
                                            ).join('')}
                                        </div>
                                    </div>
                                    <div class="student-value">${student.total_points || 0} pts</div>
                                    ${student.streak > 1 ? `<div class="streak-indicator">🔥 ${student.streak}</div>` : ''}
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Ranking por Atividades Completadas -->
                    <div class="ranking-section" id="ranking-byCompletedActivities" style="display: none;">
                        <h3 class="ranking-title">📚 Ranking por Atividades</h3>
                        <div class="ranking-list">
                            ${rankings.byCompletedActivities.slice(0, 10).map((student, index) => `
                                <div class="student-item" onclick="viewStudentDetails('${student.id}')">
                                    <div class="student-rank rank-${index + 1 <= 3 ? index + 1 : ''}">${this.getRankIcon(index + 1)}</div>
                                    <div class="student-avatar">${student.name.charAt(0).toUpperCase()}</div>
                                    <div class="student-info">
                                        <div class="student-name">${student.name}</div>
                                        <div class="student-details">
                                            <span>📚 ${student.course}</span>
                                            <span>⭐ ${student.averageScore || 0} média</span>
                                            <span>🎯 ${student.completionRate}% concluído</span>
                                        </div>
                                        <div class="badges">
                                            ${(student.badges || []).map(badge =>
                                                `<span class="badge" style="background-color: ${badge.color}">${badge.icon} ${badge.name}</span>`
                                            ).join('')}
                                        </div>
                                    </div>
                                    <div class="student-value">${student.completed_activities || 0} atividades</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Outras seções de ranking ficarão ocultas inicialmente -->
                    <div class="ranking-section" id="ranking-byAverageScore" style="display: none;">
                        <h3 class="ranking-title">⭐ Ranking por Média</h3>
                        <div class="ranking-list">
                            ${rankings.byAverageScore.slice(0, 10).map((student, index) => `
                                <div class="student-item" onclick="viewStudentDetails('${student.id}')">
                                    <div class="student-rank rank-${index + 1 <= 3 ? index + 1 : ''}">${this.getRankIcon(index + 1)}</div>
                                    <div class="student-avatar">${student.name.charAt(0).toUpperCase()}</div>
                                    <div class="student-info">
                                        <div class="student-name">${student.name}</div>
                                        <div class="student-details">
                                            <span>📚 ${student.course}</span>
                                            <span>🏆 ${student.total_points || 0} pontos</span>
                                            <span>📝 ${student.completed_activities || 0} atividades</span>
                                        </div>
                                    </div>
                                    <div class="student-value">${student.averageScore || 0}%</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>

                <!-- Visualização de Progresso -->
                <div class="progress-visualization">
                    <h3 class="ranking-title">📊 Distribuição de Desempenho</h3>
                    <div class="chart-container">
                        <canvas id="performanceChart"></canvas>
                    </div>
                </div>

                <!-- Ações -->
                <div class="actions">
                    <button class="action-btn" onclick="exportRanking()">📊 Exportar Ranking</button>
                    <button class="action-btn" onclick="location.reload()">🔄 Atualizar</button>
                    <button class="action-btn" onclick="sendMotivationalMessages()">💌 Mensagens Motivacionais</button>
                </div>
            </div>

            <script>
                const vscode = acquireVsCodeApi();

                // Dados dos rankings
                const rankings = ${JSON.stringify(rankings)};
                let currentRanking = 'byPoints';

                function showRanking(type) {
                    // Esconder todas as seções
                    document.querySelectorAll('.ranking-section').forEach(section => {
                        section.style.display = 'none';
                    });

                    // Mostrar seção selecionada
                    document.getElementById('ranking-' + type).style.display = 'block';

                    // Atualizar botões
                    document.querySelectorAll('.control-btn').forEach(btn => {
                        btn.classList.remove('active');
                    });
                    event.target.classList.add('active');

                    currentRanking = type;
                }

                function viewStudentDetails(studentId) {
                    vscode.postMessage({
                        command: 'viewStudentDetails',
                        studentId: studentId
                    });
                }

                function exportRanking() {
                    vscode.postMessage({
                        command: 'exportRanking'
                    });
                }

                function sendMotivationalMessages() {
                    const message = prompt('Digite uma mensagem motivacional para a turma:');
                    if (message) {
                        vscode.postMessage({
                            command: 'sendMotivationalMessage',
                            message: message
                        });
                    }
                }

                // Gráfico de Distribuição de Desempenho
                const ctx = document.getElementById('performanceChart').getContext('2d');
                new Chart(ctx, {
                    type: 'bar',
                    data: {
                        labels: ['Iniciante', 'Básico', 'Intermediário', 'Avançado', 'Expert'],
                        datasets: [{
                            label: 'Número de Estudantes',
                            data: ${JSON.stringify(this.calculateLevelDistribution(students))},
                            backgroundColor: [
                                'rgba(76, 175, 80, 0.8)',
                                'rgba(255, 193, 7, 0.8)',
                                'rgba(255, 152, 0, 0.8)',
                                'rgba(244, 67, 54, 0.8)',
                                'rgba(156, 39, 176, 0.8)'
                            ],
                            borderColor: [
                                'rgba(76, 175, 80, 1)',
                                'rgba(255, 193, 7, 1)',
                                'rgba(255, 152, 0, 1)',
                                'rgba(244, 67, 54, 1)',
                                'rgba(156, 39, 176, 1)'
                            ],
                            borderWidth: 2,
                            borderRadius: 8
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: {
                                labels: {
                                    color: 'white'
                                }
                            }
                        },
                        scales: {
                            y: {
                                beginAtZero: true,
                                ticks: {
                                    color: 'white'
                                },
                                grid: {
                                    color: 'rgba(255, 255, 255, 0.1)'
                                }
                            },
                            x: {
                                ticks: {
                                    color: 'white'
                                },
                                grid: {
                                    color: 'rgba(255, 255, 255, 0.1)'
                                }
                            }
                        }
                    }
                });
            </script>
        </body>
        </html>
        `;
    }

    static calculateLevelDistribution(students) {
        const distribution = [0, 0, 0, 0, 0];
        const levels = ['Iniciante', 'Básico', 'Intermediário', 'Avançado', 'Expert'];

        students.forEach(student => {
            const levelIndex = levels.indexOf(student.level);
            if (levelIndex !== -1) {
                distribution[levelIndex]++;
            }
        });

        return distribution;
    }

    static getStudentProfileHTML(student, stats) {
        return `
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>👤 Perfil do Estudante - ${student.name}</title>
            <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
            <style>
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: #ffffff;
                    margin: 0;
                    padding: 20px;
                    min-height: 100vh;
                }

                .profile-container {
                    max-width: 1000px;
                    margin: 0 auto;
                }

                .profile-header {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 20px;
                    padding: 30px;
                    margin-bottom: 30px;
                    text-align: center;
                    backdrop-filter: blur(10px);
                }

                .student-avatar {
                    width: 120px;
                    height: 120px;
                    border-radius: 50%;
                    background: linear-gradient(45deg, #667eea, #764ba2);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 3rem;
                    margin: 0 auto 20px;
                    border: 5px solid rgba(255, 255, 255, 0.3);
                }

                .student-name {
                    font-size: 2.5rem;
                    margin-bottom: 10px;
                    font-weight: bold;
                }

                .student-info {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 20px;
                    margin-bottom: 30px;
                }

                .info-card {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 15px;
                    padding: 20px;
                    text-align: center;
                }

                .info-value {
                    font-size: 2rem;
                    font-weight: bold;
                    color: #ffd700;
                    margin-bottom: 10px;
                }

                .info-label {
                    font-size: 0.9rem;
                    opacity: 0.8;
                }

                .progress-section {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 20px;
                    padding: 25px;
                    margin-bottom: 30px;
                }

                .chart-container {
                    height: 300px;
                    margin-top: 20px;
                }
            </style>
        </head>
        <body>
            <div class="profile-container">
                <div class="profile-header">
                    <div class="student-avatar">${student.name.charAt(0).toUpperCase()}</div>
                    <h1 class="student-name">${student.name}</h1>
                    <p>📚 ${student.course} • 📊 Nível ${student.level}</p>
                </div>

                <div class="student-info">
                    <div class="info-card">
                        <div class="info-value">${student.total_points || 0}</div>
                        <div class="info-label">Pontos Totais</div>
                    </div>
                    <div class="info-card">
                        <div class="info-value">${student.completed_activities || 0}</div>
                        <div class="info-label">Atividades Completadas</div>
                    </div>
                    <div class="info-card">
                        <div class="info-value">${stats.averageScore || 0}%</div>
                        <div class="info-label">Média Geral</div>
                    </div>
                    <div class="info-card">
                        <div class="info-value">${stats.totalSubmissions || 0}</div>
                        <div class="info-label">Submissões Totais</div>
                    </div>
                </div>

                <div class="progress-section">
                    <h3>📊 Progresso ao Longo do Tempo</h3>
                    <div class="chart-container">
                        <canvas id="progressChart"></canvas>
                    </div>
                </div>
            </div>

            <script>
                // Gráfico de progresso seria implementado aqui
                const ctx = document.getElementById('progressChart').getContext('2d');
                new Chart(ctx, {
                    type: 'line',
                    data: {
                        labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
                        datasets: [{
                            label: 'Pontos Acumulados',
                            data: [0, 50, 120, 180, 250, ${student.total_points || 0}],
                            borderColor: '#ffd700',
                            backgroundColor: 'rgba(255, 215, 0, 0.1)',
                            tension: 0.4,
                            fill: true
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: {
                                labels: {
                                    color: 'white'
                                }
                            }
                        },
                        scales: {
                            y: {
                                beginAtZero: true,
                                ticks: {
                                    color: 'white'
                                },
                                grid: {
                                    color: 'rgba(255, 255, 255, 0.1)'
                                }
                            },
                            x: {
                                ticks: {
                                    color: 'white'
                                },
                                grid: {
                                    color: 'rgba(255, 255, 255, 0.1)'
                                }
                            }
                        }
                    }
                });
            </script>
        </body>
        </html>
        `;
    }
}

module.exports = EducationalTemplates;