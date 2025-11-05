/**
 * 用户管理模块
 * 提供用户的创建、查询、更新和删除功能
 */

class UserModule {
  constructor() {
    this.users = [];
  }

  /**
   * 创建新用户
   * @param {string} username - 用户名
   * @param {string} email - 电子邮箱
   * @returns {object} 创建的用户对象
   */
  createUser(username, email) {
    const user = {
      id: Date.now(),
      username,
      email,
      createdAt: new Date().toISOString()
    };
    
    this.users.push(user);
    console.log(`用户 ${username} 创建成功！`);
    return user;
  }

  /**
   * 根据ID查找用户
   * @param {number} id - 用户ID
   * @returns {object|null} 用户对象或null
   */
  findUserById(id) {
    return this.users.find(user => user.id === id);
  }

  /**
   * 获取所有用户
   * @returns {array} 用户列表
   */
  getAllUsers() {
    return this.users;
  }

  /**
   * 更新用户信息
   * @param {number} id - 用户ID
   * @param {object} updates - 要更新的字段
   * @returns {object|null} 更新后的用户对象或null
   */
  updateUser(id, updates) {
    const userIndex = this.users.findIndex(user => user.id === id);
    if (userIndex === -1) {
      return null;
    }
    
    this.users[userIndex] = { ...this.users[userIndex], ...updates };
    console.log(`用户ID ${id} 更新成功！`);
    return this.users[userIndex];
  }

  /**
   * 删除用户
   * @param {number} id - 用户ID
   * @returns {boolean} 是否删除成功
   */
  deleteUser(id) {
    const initialLength = this.users.length;
    this.users = this.users.filter(user => user.id !== id);
    const deleted = this.users.length < initialLength;
    
    if (deleted) {
      console.log(`用户ID ${id} 删除成功！`);
    }
    
    return deleted;
  }
}

module.exports = UserModule;