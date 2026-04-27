const Auth = {
    STORAGE_KEY: 'user4399',
    USERS_KEY: 'users4399',
    
    getCurrentUser() {
        const userData = localStorage.getItem(this.STORAGE_KEY);
        return userData ? JSON.parse(userData) : null;
    },
    
    saveCurrentUser(user) {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));
    },
    
    clearCurrentUser() {
        localStorage.removeItem(this.STORAGE_KEY);
    },
    
    getAllUsers() {
        const usersData = localStorage.getItem(this.USERS_KEY);
        return usersData ? JSON.parse(usersData) : {};
    },
    
    saveAllUsers(users) {
        localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
    },
    
    register(account, password, nickname) {
        const users = this.getAllUsers();
        
        if (users[account]) {
            return { success: false, message: '该账号已被注册' };
        }
        
        const user = {
            account: account,
            password: password,
            nickname: nickname,
            regTime: new Date().toLocaleDateString('zh-CN')
        };
        
        users[account] = user;
        this.saveAllUsers(users);
        
        return { success: true, user: user };
    },
    
    login(account, password) {
        const users = this.getAllUsers();
        const user = users[account];
        
        if (!user) {
            return { success: false, message: '账号不存在' };
        }
        
        if (user.password !== password) {
            return { success: false, message: '密码错误' };
        }
        
        this.saveCurrentUser(user);
        return { success: true, user: user };
    },
    
    logout() {
        this.clearCurrentUser();
    },
    
    updateNickname(newNickname) {
        const currentUser = this.getCurrentUser();
        if (!currentUser) {
            return { success: false, message: '请先登录' };
        }
        
        const users = this.getAllUsers();
        const user = users[currentUser.account];
        
        if (user) {
            user.nickname = newNickname;
            this.saveAllUsers(users);
            this.saveCurrentUser(user);
            return { success: true, user: user };
        }
        
        return { success: false, message: '用户不存在' };
    },
    
    updatePassword(oldPassword, newPassword) {
        const currentUser = this.getCurrentUser();
        if (!currentUser) {
            return { success: false, message: '请先登录' };
        }
        
        const users = this.getAllUsers();
        const user = users[currentUser.account];
        
        if (!user) {
            return { success: false, message: '用户不存在' };
        }
        
        if (user.password !== oldPassword) {
            return { success: false, message: '原密码错误' };
        }
        
        user.password = newPassword;
        this.saveAllUsers(users);
        this.saveCurrentUser(user);
        return { success: true };
    }
};

const Validator = {
    account(value) {
        if (!value || value.trim() === '') {
            return { valid: false, message: '账号不能为空' };
        }
        if (value.length < 4) {
            return { valid: false, message: '账号长度不能少于4位' };
        }
        if (value.length > 20) {
            return { valid: false, message: '账号长度不能超过20位' };
        }
        const regex = /^[a-zA-Z0-9_]+$/;
        if (!regex.test(value)) {
            return { valid: false, message: '账号只能包含字母、数字和下划线' };
        }
        return { valid: true };
    },
    
    password(value) {
        if (!value || value === '') {
            return { valid: false, message: '密码不能为空' };
        }
        if (value.length < 6) {
            return { valid: false, message: '密码长度不能少于6位' };
        }
        if (value.length > 20) {
            return { valid: false, message: '密码长度不能超过20位' };
        }
        return { valid: true };
    },
    
    confirmPassword(password, confirmPassword) {
        if (!confirmPassword || confirmPassword === '') {
            return { valid: false, message: '确认密码不能为空' };
        }
        if (password !== confirmPassword) {
            return { valid: false, message: '两次输入的密码不一致' };
        }
        return { valid: true };
    },
    
    nickname(value) {
        if (!value || value.trim() === '') {
            return { valid: false, message: '昵称不能为空' };
        }
        const length = this.getChineseLength(value);
        if (length < 2) {
            return { valid: false, message: '昵称长度不能少于2个字符' };
        }
        if (length > 10) {
            return { valid: false, message: '昵称长度不能超过10个字符' };
        }
        return { valid: true };
    },
    
    getChineseLength(str) {
        let length = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charAt(i);
            if (/[\u4e00-\u9fa5]/.test(char)) {
                length += 2;
            } else {
                length += 1;
            }
        }
        return Math.ceil(length / 2);
    }
};

const UI = {
    showError(inputElement, errorElement, message) {
        if (inputElement) {
            inputElement.classList.add('error');
            inputElement.classList.remove('valid');
        }
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.classList.add('show');
        }
    },
    
    hideError(inputElement, errorElement) {
        if (inputElement) {
            inputElement.classList.remove('error');
            inputElement.classList.add('valid');
        }
        if (errorElement) {
            errorElement.classList.remove('show');
        }
    },
    
    updateLoginState() {
        const user = Auth.getCurrentUser();
        const loginButtons = document.getElementById('loginButtons');
        const userInfo = document.getElementById('userInfo');
        const userNameDisplay = document.getElementById('userNameDisplay');
        
        if (user && loginButtons && userInfo) {
            loginButtons.style.display = 'none';
            userInfo.style.display = 'flex';
            if (userNameDisplay) {
                userNameDisplay.textContent = user.nickname;
            }
        } else if (loginButtons && userInfo) {
            loginButtons.style.display = 'flex';
            userInfo.style.display = 'none';
        }
    },
    
    checkProfileAccess() {
        const user = Auth.getCurrentUser();
        const currentPath = window.location.pathname;
        const fileName = currentPath.substring(currentPath.lastIndexOf('/') + 1);
        
        if (fileName === 'profile.html' && !user) {
            alert('请先登录');
            window.location.href = 'login.html';
            return false;
        }
        return true;
    }
};

const Modal = {
    open(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
            document.body.classList.add('modal-open');
        }
    },
    
    close(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('active');
            document.body.classList.remove('modal-open');
            this.clearForm(modalId);
        }
    },
    
    closeAll() {
        const modals = document.querySelectorAll('.modal-overlay');
        modals.forEach(modal => {
            modal.classList.remove('active');
        });
        document.body.classList.remove('modal-open');
    },
    
    clearForm(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;
        
        const inputs = modal.querySelectorAll('input');
        inputs.forEach(input => {
            input.value = '';
            input.classList.remove('error', 'valid');
        });
        
        const errors = modal.querySelectorAll('.error-text');
        errors.forEach(error => {
            error.classList.remove('show');
        });
        
        const successMsgs = modal.querySelectorAll('.success-message');
        successMsgs.forEach(msg => {
            msg.classList.remove('show');
        });
    },
    
    switchModal(fromModalId, toModalId) {
        this.close(fromModalId);
        setTimeout(() => {
            this.open(toModalId);
        }, 100);
    },
    
    init() {
        const openLoginModal = document.getElementById('openLoginModal');
        const openRegisterModal = document.getElementById('openRegisterModal');
        const openProfileModal = document.getElementById('openProfileModal');
        
        const closeLoginModal = document.getElementById('closeLoginModal');
        const closeRegisterModal = document.getElementById('closeRegisterModal');
        const closeProfileModal = document.getElementById('closeProfileModal');
        
        const switchToRegister = document.getElementById('switchToRegister');
        const switchToLogin = document.getElementById('switchToLogin');
        
        if (openLoginModal) {
            openLoginModal.addEventListener('click', (e) => {
                e.preventDefault();
                this.open('loginModal');
            });
        }
        
        if (openRegisterModal) {
            openRegisterModal.addEventListener('click', (e) => {
                e.preventDefault();
                this.open('registerModal');
            });
        }
        
        if (openProfileModal) {
            openProfileModal.addEventListener('click', (e) => {
                e.preventDefault();
                this.updateProfileModal();
                this.open('profileModal');
            });
        }
        
        if (closeLoginModal) {
            closeLoginModal.addEventListener('click', () => {
                this.close('loginModal');
            });
        }
        
        if (closeRegisterModal) {
            closeRegisterModal.addEventListener('click', () => {
                this.close('registerModal');
            });
        }
        
        if (closeProfileModal) {
            closeProfileModal.addEventListener('click', () => {
                this.close('profileModal');
            });
        }
        
        if (switchToRegister) {
            switchToRegister.addEventListener('click', (e) => {
                e.preventDefault();
                this.switchModal('loginModal', 'registerModal');
            });
        }
        
        if (switchToLogin) {
            switchToLogin.addEventListener('click', (e) => {
                e.preventDefault();
                this.switchModal('registerModal', 'loginModal');
            });
        }
        
        const modals = document.querySelectorAll('.modal-overlay');
        modals.forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.close(modal.id);
                }
            });
        });
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeAll();
            }
        });
    },
    
    updateProfileModal() {
        const user = Auth.getCurrentUser();
        if (!user) return;
        
        const profileNickname = document.getElementById('profileNicknameModal');
        const profileAccount = document.getElementById('profileAccountModal');
        const profileRegTime = document.getElementById('profileRegTimeModal');
        const profileAvatar = document.getElementById('profileAvatarModal');
        
        if (profileNickname) profileNickname.textContent = user.nickname;
        if (profileAccount) profileAccount.textContent = user.account;
        if (profileRegTime) profileRegTime.textContent = user.regTime;
        if (profileAvatar) profileAvatar.textContent = user.nickname.charAt(0).toUpperCase();
    }
};

const FormHandlers = {
    initLoginForm() {
        const form = document.getElementById('loginFormModal');
        if (!form) return;
        
        const accountInput = document.getElementById('loginAccountModal');
        const passwordInput = document.getElementById('loginPasswordModal');
        const accountError = document.getElementById('loginAccountErrorModal');
        const passwordError = document.getElementById('loginPasswordErrorModal');
        
        if (accountInput) {
            accountInput.addEventListener('blur', () => {
                const result = Validator.account(accountInput.value);
                if (result.valid) {
                    UI.hideError(accountInput, accountError);
                } else {
                    UI.showError(accountInput, accountError, result.message);
                }
            });
            
            accountInput.addEventListener('input', () => {
                const result = Validator.account(accountInput.value);
                if (result.valid) {
                    UI.hideError(accountInput, accountError);
                }
            });
        }
        
        if (passwordInput) {
            passwordInput.addEventListener('blur', () => {
                if (passwordInput.value === '') {
                    UI.showError(passwordInput, passwordError, '密码不能为空');
                } else {
                    UI.hideError(passwordInput, passwordError);
                }
            });
            
            passwordInput.addEventListener('input', () => {
                if (passwordInput.value !== '') {
                    UI.hideError(passwordInput, passwordError);
                }
            });
        }
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            
            const accountResult = Validator.account(accountInput.value);
            if (!accountResult.valid) {
                UI.showError(accountInput, accountError, accountResult.message);
                isValid = false;
            } else {
                UI.hideError(accountInput, accountError);
            }
            
            if (passwordInput.value === '') {
                UI.showError(passwordInput, passwordError, '密码不能为空');
                isValid = false;
            } else {
                UI.hideError(passwordInput, passwordError);
            }
            
            if (!isValid) return;
            
            const result = Auth.login(accountInput.value.trim(), passwordInput.value);
            
            if (result.success) {
                Modal.close('loginModal');
                UI.updateLoginState();
                alert('登录成功！');
            } else {
                alert(result.message);
            }
        });
    },
    
    initRegisterForm() {
        const form = document.getElementById('registerFormModal');
        if (!form) return;
        
        const accountInput = document.getElementById('registerAccountModal');
        const nicknameInput = document.getElementById('registerNicknameModal');
        const passwordInput = document.getElementById('registerPasswordModal');
        const confirmPasswordInput = document.getElementById('registerConfirmPasswordModal');
        
        const accountError = document.getElementById('registerAccountErrorModal');
        const nicknameError = document.getElementById('registerNicknameErrorModal');
        const passwordError = document.getElementById('registerPasswordErrorModal');
        const confirmPasswordError = document.getElementById('registerConfirmPasswordErrorModal');
        
        if (accountInput) {
            accountInput.addEventListener('blur', () => {
                const result = Validator.account(accountInput.value);
                if (result.valid) {
                    UI.hideError(accountInput, accountError);
                } else {
                    UI.showError(accountInput, accountError, result.message);
                }
            });
            
            accountInput.addEventListener('input', () => {
                const result = Validator.account(accountInput.value);
                if (result.valid) {
                    UI.hideError(accountInput, accountError);
                }
            });
        }
        
        if (nicknameInput) {
            nicknameInput.addEventListener('blur', () => {
                const result = Validator.nickname(nicknameInput.value);
                if (result.valid) {
                    UI.hideError(nicknameInput, nicknameError);
                } else {
                    UI.showError(nicknameInput, nicknameError, result.message);
                }
            });
            
            nicknameInput.addEventListener('input', () => {
                const result = Validator.nickname(nicknameInput.value);
                if (result.valid) {
                    UI.hideError(nicknameInput, nicknameError);
                }
            });
        }
        
        if (passwordInput) {
            passwordInput.addEventListener('blur', () => {
                const result = Validator.password(passwordInput.value);
                if (result.valid) {
                    UI.hideError(passwordInput, passwordError);
                } else {
                    UI.showError(passwordInput, passwordError, result.message);
                }
            });
            
            passwordInput.addEventListener('input', () => {
                const result = Validator.password(passwordInput.value);
                if (result.valid) {
                    UI.hideError(passwordInput, passwordError);
                }
            });
        }
        
        if (confirmPasswordInput) {
            confirmPasswordInput.addEventListener('blur', () => {
                const result = Validator.confirmPassword(passwordInput.value, confirmPasswordInput.value);
                if (result.valid) {
                    UI.hideError(confirmPasswordInput, confirmPasswordError);
                } else {
                    UI.showError(confirmPasswordInput, confirmPasswordError, result.message);
                }
            });
            
            confirmPasswordInput.addEventListener('input', () => {
                const result = Validator.confirmPassword(passwordInput.value, confirmPasswordInput.value);
                if (result.valid) {
                    UI.hideError(confirmPasswordInput, confirmPasswordError);
                }
            });
        }
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            
            const accountResult = Validator.account(accountInput.value);
            if (!accountResult.valid) {
                UI.showError(accountInput, accountError, accountResult.message);
                isValid = false;
            } else {
                UI.hideError(accountInput, accountError);
            }
            
            const nicknameResult = Validator.nickname(nicknameInput.value);
            if (!nicknameResult.valid) {
                UI.showError(nicknameInput, nicknameError, nicknameResult.message);
                isValid = false;
            } else {
                UI.hideError(nicknameInput, nicknameError);
            }
            
            const passwordResult = Validator.password(passwordInput.value);
            if (!passwordResult.valid) {
                UI.showError(passwordInput, passwordError, passwordResult.message);
                isValid = false;
            } else {
                UI.hideError(passwordInput, passwordError);
            }
            
            const confirmResult = Validator.confirmPassword(passwordInput.value, confirmPasswordInput.value);
            if (!confirmResult.valid) {
                UI.showError(confirmPasswordInput, confirmPasswordError, confirmResult.message);
                isValid = false;
            } else {
                UI.hideError(confirmPasswordInput, confirmPasswordError);
            }
            
            if (!isValid) return;
            
            const result = Auth.register(
                accountInput.value.trim(),
                passwordInput.value,
                nicknameInput.value.trim()
            );
            
            if (result.success) {
                Modal.switchModal('registerModal', 'loginModal');
                alert('注册成功！请登录');
            } else {
                alert(result.message);
            }
        });
    },
    
    initProfilePage() {
        const user = Auth.getCurrentUser();
        if (!user) return;
        
        const profileNickname = document.getElementById('profileNickname');
        const profileAccount = document.getElementById('profileAccount');
        const profileRegTime = document.getElementById('profileRegTime');
        const profileAvatar = document.getElementById('profileAvatar');
        
        if (profileNickname) profileNickname.textContent = user.nickname;
        if (profileAccount) profileAccount.textContent = user.account;
        if (profileRegTime) profileRegTime.textContent = user.regTime;
        if (profileAvatar) profileAvatar.textContent = user.nickname.charAt(0).toUpperCase();
        
        this.initTabs();
        this.initNicknameForm();
        this.initPasswordForm();
    },
    
    initTabs() {
        const tabBtns = document.querySelectorAll('.modal-overlay .tab-btn');
        const tabContents = document.querySelectorAll('.modal-overlay .tab-content');
        
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const tabName = btn.getAttribute('data-tab');
                
                tabBtns.forEach(b => b.classList.remove('active'));
                tabContents.forEach(c => c.classList.remove('active'));
                
                btn.classList.add('active');
                document.getElementById(tabName + 'TabModal').classList.add('active');
            });
        });
    },
    
    initNicknameForm() {
        const form = document.getElementById('nicknameFormModal');
        if (!form) return;
        
        const nicknameInput = document.getElementById('newNicknameModal');
        const nicknameError = document.getElementById('nicknameErrorModal');
        const successMsg = document.getElementById('nicknameSuccessModal');
        
        if (nicknameInput) {
            nicknameInput.addEventListener('blur', () => {
                const result = Validator.nickname(nicknameInput.value);
                if (result.valid) {
                    UI.hideError(nicknameInput, nicknameError);
                } else {
                    UI.showError(nicknameInput, nicknameError, result.message);
                }
            });
            
            nicknameInput.addEventListener('input', () => {
                const result = Validator.nickname(nicknameInput.value);
                if (result.valid) {
                    UI.hideError(nicknameInput, nicknameError);
                }
            });
        }
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (successMsg) successMsg.classList.remove('show');
            
            const result = Validator.nickname(nicknameInput.value);
            if (!result.valid) {
                UI.showError(nicknameInput, nicknameError, result.message);
                return;
            }
            
            UI.hideError(nicknameInput, nicknameError);
            
            const updateResult = Auth.updateNickname(nicknameInput.value.trim());
            
            if (updateResult.success) {
                if (successMsg) successMsg.classList.add('show');
                
                const profileNickname = document.getElementById('profileNicknameModal');
                const userNameDisplay = document.getElementById('userNameDisplay');
                const profileAvatar = document.getElementById('profileAvatarModal');
                
                if (profileNickname) profileNickname.textContent = updateResult.user.nickname;
                if (userNameDisplay) userNameDisplay.textContent = updateResult.user.nickname;
                if (profileAvatar) profileAvatar.textContent = updateResult.user.nickname.charAt(0).toUpperCase();
                
                nicknameInput.value = '';
                
                setTimeout(() => {
                    if (successMsg) successMsg.classList.remove('show');
                }, 3000);
            } else {
                alert(updateResult.message);
            }
        });
    },
    
    initPasswordForm() {
        const form = document.getElementById('passwordFormModal');
        if (!form) return;
        
        const oldPasswordInput = document.getElementById('oldPasswordModal');
        const newPasswordInput = document.getElementById('newPasswordModal');
        const confirmNewPasswordInput = document.getElementById('confirmNewPasswordModal');
        
        const oldPasswordError = document.getElementById('oldPasswordErrorModal');
        const newPasswordError = document.getElementById('newPasswordErrorModal');
        const confirmNewPasswordError = document.getElementById('confirmNewPasswordErrorModal');
        const successMsg = document.getElementById('passwordSuccessModal');
        
        if (oldPasswordInput) {
            oldPasswordInput.addEventListener('blur', () => {
                if (oldPasswordInput.value === '') {
                    UI.showError(oldPasswordInput, oldPasswordError, '原密码不能为空');
                } else {
                    UI.hideError(oldPasswordInput, oldPasswordError);
                }
            });
            
            oldPasswordInput.addEventListener('input', () => {
                if (oldPasswordInput.value !== '') {
                    UI.hideError(oldPasswordInput, oldPasswordError);
                }
            });
        }
        
        if (newPasswordInput) {
            newPasswordInput.addEventListener('blur', () => {
                const result = Validator.password(newPasswordInput.value);
                if (result.valid) {
                    UI.hideError(newPasswordInput, newPasswordError);
                } else {
                    UI.showError(newPasswordInput, newPasswordError, result.message);
                }
            });
            
            newPasswordInput.addEventListener('input', () => {
                const result = Validator.password(newPasswordInput.value);
                if (result.valid) {
                    UI.hideError(newPasswordInput, newPasswordError);
                }
            });
        }
        
        if (confirmNewPasswordInput) {
            confirmNewPasswordInput.addEventListener('blur', () => {
                const result = Validator.confirmPassword(newPasswordInput.value, confirmNewPasswordInput.value);
                if (result.valid) {
                    UI.hideError(confirmNewPasswordInput, confirmNewPasswordError);
                } else {
                    UI.showError(confirmNewPasswordInput, confirmNewPasswordError, result.message);
                }
            });
            
            confirmNewPasswordInput.addEventListener('input', () => {
                const result = Validator.confirmPassword(newPasswordInput.value, confirmNewPasswordInput.value);
                if (result.valid) {
                    UI.hideError(confirmNewPasswordInput, confirmNewPasswordError);
                }
            });
        }
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (successMsg) successMsg.classList.remove('show');
            
            let isValid = true;
            
            if (oldPasswordInput.value === '') {
                UI.showError(oldPasswordInput, oldPasswordError, '原密码不能为空');
                isValid = false;
            } else {
                UI.hideError(oldPasswordInput, oldPasswordError);
            }
            
            const newPasswordResult = Validator.password(newPasswordInput.value);
            if (!newPasswordResult.valid) {
                UI.showError(newPasswordInput, newPasswordError, newPasswordResult.message);
                isValid = false;
            } else {
                UI.hideError(newPasswordInput, newPasswordError);
            }
            
            const confirmResult = Validator.confirmPassword(newPasswordInput.value, confirmNewPasswordInput.value);
            if (!confirmResult.valid) {
                UI.showError(confirmNewPasswordInput, confirmNewPasswordError, confirmResult.message);
                isValid = false;
            } else {
                UI.hideError(confirmNewPasswordInput, confirmNewPasswordError);
            }
            
            if (!isValid) return;
            
            const updateResult = Auth.updatePassword(
                oldPasswordInput.value,
                newPasswordInput.value
            );
            
            if (updateResult.success) {
                if (successMsg) successMsg.classList.add('show');
                
                oldPasswordInput.value = '';
                newPasswordInput.value = '';
                confirmNewPasswordInput.value = '';
                
                setTimeout(() => {
                    if (successMsg) successMsg.classList.remove('show');
                }, 3000);
            } else {
                alert(updateResult.message);
            }
        });
    },
    
    initLogout() {
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                if (confirm('确定要退出登录吗？')) {
                    Auth.logout();
                    UI.updateLoginState();
                }
            });
        }
    },
    
    initSearch() {
        const searchInput = document.getElementById('searchInput');
        const searchBtn = document.getElementById('searchBtn');
        
        if (!searchInput || !searchBtn) return;
        
        const performSearch = () => {
            const keyword = searchInput.value.trim();
            if (keyword) {
                alert(`正在搜索: "${keyword}"\n\n这是演示页面，实际搜索功能需要后端支持。`);
            } else {
                alert('请输入搜索关键词');
            }
        };
        
        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    UI.checkProfileAccess();
    UI.updateLoginState();
    
    Modal.init();
    FormHandlers.initLoginForm();
    FormHandlers.initRegisterForm();
    FormHandlers.initProfilePage();
    FormHandlers.initTabs();
    FormHandlers.initNicknameForm();
    FormHandlers.initPasswordForm();
    FormHandlers.initLogout();
    FormHandlers.initSearch();
});
