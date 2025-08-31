// Security utilities for input sanitization and XSS prevention
export class SecurityUtils {
  // HTML entity encoding map
  private static readonly HTML_ENTITIES: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#x27;',
    '/': '&#x2F;',
    '`': '&#96;',
    '=': '&#x3D;'
  };

  // Regex patterns for validation
  private static readonly PATTERNS = {
    // Allow alphanumeric, spaces, common punctuation, unicode letters
    SEARCH_QUERY: /^[a-zA-Z0-9\s\-_.(),'"!?&@#$%+*÷×±≤≥≠∞√π∑∏∆Ω∈∉∪∩⊂⊃⊆⊇∅℘ℕℤℚℝℂ\u00C0-\u017F\u0100-\u024F\u1E00-\u1EFF]*$/,
    // Script tag detection (case insensitive)
    SCRIPT_TAG: /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
    // Event handler attributes
    EVENT_HANDLERS: /\bon\w+\s*=/gi,
    // JavaScript URLs
    JAVASCRIPT_URL: /^\s*javascript:/i,
    // Data URLs with JavaScript
    DATA_URL_JS: /^\s*data:.*script/i
  };

  /**
   * Escape HTML entities to prevent XSS attacks
   */
  public static escapeHtml(input: string): string {
    if (typeof input !== 'string') {
      return '';
    }
    
    return input.replace(/[&<>"'`=/]/g, (char) => {
      return SecurityUtils.HTML_ENTITIES[char] || char;
    });
  }

  /**
   * Sanitize search query input
   */
  public static sanitizeSearchQuery(query: string): string {
    if (typeof query !== 'string') {
      return '';
    }

    // Remove null bytes and control characters except tab, newline, carriage return
    // eslint-disable-next-line no-control-regex
    let sanitized = query.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
    
    // Trim whitespace
    sanitized = sanitized.trim();
    
    // Limit length to prevent DoS
    if (sanitized.length > 100) {
      sanitized = sanitized.substring(0, 100);
    }

    // Check against allowed pattern
    if (!SecurityUtils.PATTERNS.SEARCH_QUERY.test(sanitized)) {
      // Remove disallowed characters
      sanitized = sanitized.replace(/[^a-zA-Z0-9\s\-_.(),'"!?&@#$%+*÷×±≤≥≠∞√π∑∏∆Ω∈∉∪∩⊂⊃⊆⊇∅℘ℕℤℚℝℂ\u00C0-\u017F\u0100-\u024F\u1E00-\u1EFF]/g, '');
    }

    return sanitized;
  }

  /**
   * Validate and sanitize URL to prevent JavaScript injection
   */
  public static sanitizeUrl(url: string): string {
    if (typeof url !== 'string') {
      return '';
    }

    const trimmed = url.trim();
    
    // Block dangerous protocols
    if (SecurityUtils.PATTERNS.JAVASCRIPT_URL.test(trimmed) || 
        SecurityUtils.PATTERNS.DATA_URL_JS.test(trimmed)) {
      return '';
    }

    // Only allow HTTP(S), relative URLs, and mailto
    if (!/^(https?:\/\/|\/|mailto:)/i.test(trimmed) && trimmed !== '') {
      return '';
    }

    return trimmed;
  }

  /**
   * Safely stringify JSON for embedding in script tags
   */
  public static safeJsonStringify<T>(obj: T): string {
    try {
      const json = JSON.stringify(obj);
      if (!json) {
        return '{}';
      }

      // Replace dangerous characters that could break out of script tags
      return json
        .replace(/</g, '\\u003c')
        .replace(/>/g, '\\u003e')
        .replace(/&/g, '\\u0026')
        .replace(/'/g, '\\u0027')
        .replace(/"/g, '\\u0022')
        .replace(/\//g, '\\u002f')
        .replace(/\\/g, '\\u005c')
        .replace(/\u2028/g, '\\u2028') // Line separator
        .replace(/\u2029/g, '\\u2029'); // Paragraph separator
    } catch (error) {
      console.error('Failed to stringify object safely:', error);
      return '{}';
    }
  }

  /**
   * Detect potential XSS attempts
   */
  public static detectXssAttempt(input: string): boolean {
    if (typeof input !== 'string') {
      return false;
    }

    const lowercased = input.toLowerCase();
    
    return (
      SecurityUtils.PATTERNS.SCRIPT_TAG.test(input) ||
      SecurityUtils.PATTERNS.EVENT_HANDLERS.test(input) ||
      SecurityUtils.PATTERNS.JAVASCRIPT_URL.test(input) ||
      // eslint-disable-next-line no-script-url
      lowercased.includes('javascript:') ||
      lowercased.includes('vbscript:') ||
      lowercased.includes('data:text/html') ||
      lowercased.includes('<iframe') ||
      lowercased.includes('<object') ||
      lowercased.includes('<embed') ||
      lowercased.includes('<link') ||
      lowercased.includes('<meta') ||
      lowercased.includes('expression(') ||
      lowercased.includes('import(') ||
      lowercased.includes('eval(')
    );
  }

  /**
   * Create a Content Security Policy nonce for inline scripts
   */
  public static generateNonce(): string {
    const array = new Uint8Array(16);
    crypto.getRandomValues(array);
    return btoa(String.fromCharCode.apply(null, Array.from(array)));
  }

  /**
   * Validate file upload names to prevent directory traversal
   */
  public static sanitizeFileName(fileName: string): string {
    if (typeof fileName !== 'string') {
      return '';
    }

    // Remove path separators and dangerous characters
    const sanitized = fileName
      .replace(/[/\\]/g, '')
      .replace(/\.\./g, '')
      .replace(/[<>:"|?*]/g, '')
      .trim();

    // Ensure the filename isn't empty after sanitization
    if (sanitized.length === 0) {
      return 'untitled';
    }

    // Limit length
    if (sanitized.length > 255) {
      return sanitized.substring(0, 255);
    }

    return sanitized;
  }
}

// Input validation utilities
export class InputValidator {
  /**
   * Validate email format
   */
  public static isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email) && email.length <= 254;
  }

  /**
   * Validate password strength
   */
  public static isStrongPassword(password: string): boolean {
    // At least 8 characters, one uppercase, one lowercase, one number
    const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return strongPasswordRegex.test(password);
  }

  /**
   * Validate phone number format (international)
   */
  public static isValidPhoneNumber(phone: string): boolean {
    const phoneRegex = /^\+?[1-9]\d{1,14}$/;
    return phoneRegex.test(phone.replace(/[\s\-()]/g, ''));
  }
}