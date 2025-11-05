/**
 * 产品管理模块
 * 提供产品的创建、查询、更新、删除和库存管理功能
 */

class ProductModule {
  constructor() {
    this.products = [];
  }

  /**
   * 创建新产品
   * @param {string} name - 产品名称
   * @param {number} price - 产品价格
   * @param {number} stock - 库存数量
   * @returns {object} 创建的产品对象
   */
  createProduct(name, price, stock) {
    const product = {
      id: Date.now(),
      name,
      price,
      stock,
      createdAt: new Date().toISOString()
    };
    
    this.products.push(product);
    console.log(`产品 ${name} 创建成功！`);
    return product;
  }

  /**
   * 根据ID查找产品
   * @param {number} id - 产品ID
   * @returns {object|null} 产品对象或null
   */
  findProductById(id) {
    return this.products.find(product => product.id === id);
  }

  /**
   * 获取所有产品
   * @returns {array} 产品列表
   */
  getAllProducts() {
    return this.products;
  }

  /**
   * 更新产品信息
   * @param {number} id - 产品ID
   * @param {object} updates - 要更新的字段
   * @returns {object|null} 更新后的产品对象或null
   */
  updateProduct(id, updates) {
    const productIndex = this.products.findIndex(product => product.id === id);
    if (productIndex === -1) {
      return null;
    }
    
    this.products[productIndex] = { ...this.products[productIndex], ...updates };
    console.log(`产品ID ${id} 更新成功！`);
    return this.products[productIndex];
  }

  /**
   * 删除产品
   * @param {number} id - 产品ID
   * @returns {boolean} 是否删除成功
   */
  deleteProduct(id) {
    const initialLength = this.products.length;
    this.products = this.products.filter(product => product.id !== id);
    const deleted = this.products.length < initialLength;
    
    if (deleted) {
      console.log(`产品ID ${id} 删除成功！`);
    }
    
    return deleted;
  }

  /**
   * 更新产品库存
   * @param {number} id - 产品ID
   * @param {number} quantity - 要增加或减少的数量（正数增加，负数减少）
   * @returns {object|null} 更新后的产品对象或null
   */
  updateStock(id, quantity) {
    const product = this.findProductById(id);
    if (!product) {
      return null;
    }
    
    const newStock = product.stock + quantity;
    if (newStock < 0) {
      console.error(`库存不足！当前库存：${product.stock}`);
      return null;
    }
    
    product.stock = newStock;
    console.log(`产品ID ${id} 库存更新成功！当前库存：${product.stock}`);
    return product;
  }

  /**
   * 检查产品库存是否充足
   * @param {number} id - 产品ID
   * @param {number} quantity - 需要的数量
   * @returns {boolean} 库存是否充足
   */
  checkStockAvailability(id, quantity) {
    const product = this.findProductById(id);
    return product && product.stock >= quantity;
  }
}

module.exports = ProductModule;