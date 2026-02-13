export class TestHelper {
  /**
   * Wait for a specified duration
   * @param ms - Milliseconds to wait
   */
  static async wait(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Generate random string
   * @param length - Length of the string
   */
  static generateRandomString(length: number = 10): string {
    return Math.random().toString(36).substring(2, length + 2);
  }

  /**
   * Generate random email
   */
  static generateRandomEmail(): string {
    return `test_${this.generateRandomString()}@example.com`;
  }

  /**
   * Format date to string
   * @param date - Date object
   */
  static formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  /**
   * Get current timestamp
   */
  static getTimestamp(): string {
    return new Date().getTime().toString();
  }

  /**
   * Parse price string to number
   * @param priceString - Price string (e.g., "$29.99")
   */
  static parsePrice(priceString: string): number {
    return parseFloat(priceString.replace(/[^0-9.]/g, ''));
  }
}
