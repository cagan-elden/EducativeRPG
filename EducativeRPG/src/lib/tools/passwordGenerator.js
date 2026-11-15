let generatePassword = (length = 16, options = {}) => {
  const {
    uppercase = true,
    lowercase = true,
    numbers = true,
    symbols = true
  } = options;

  const charSets = {
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    numbers: '0123456789',
    symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?'
  };

  let allowedChars = '';
  const guaranteedChars = [];

  // Helper function for cryptographically secure random integer (0 to max - 1)
  const getSecureRandomInt = (max) => {
    const array = new Uint32Array(1);
    const maxUint32 = 0xffffffff;
    const limit = maxUint32 - (maxUint32 % max);
    let randomValue;
    
    // Rejection sampling avoids modulo bias
    do {
      crypto.getRandomValues(array);
      randomValue = array[0];
    } while (randomValue >= limit);
    
    return randomValue % max;
  };

  // Build the character pool and pick one guaranteed character per active set
  if (uppercase) {
    allowedChars += charSets.uppercase;
    guaranteedChars.push(charSets.uppercase[getSecureRandomInt(charSets.uppercase.length)]);
  }
  if (lowercase) {
    allowedChars += charSets.lowercase;
    guaranteedChars.push(charSets.lowercase[getSecureRandomInt(charSets.lowercase.length)]);
  }
  if (numbers) {
    allowedChars += charSets.numbers;
    guaranteedChars.push(charSets.numbers[getSecureRandomInt(charSets.numbers.length)]);
  }
  if (symbols) {
    allowedChars += charSets.symbols;
    guaranteedChars.push(charSets.symbols[getSecureRandomInt(charSets.symbols.length)]);
  }

  if (!allowedChars) {
    throw new Error('At least one character type must be selected.');
  }

  if (length < guaranteedChars.length) {
    throw new Error(`Password length must be at least ${guaranteedChars.length} to include all selected types.`);
  }

  // Fill the remaining length with random characters from the full pool
  const passwordChars = [...guaranteedChars];
  for (let i = guaranteedChars.length; i < length; i++) {
    const randomIndex = getSecureRandomInt(allowedChars.length);
    passwordChars.push(allowedChars[randomIndex]);
  }

  // Shuffle the array using the Fisher-Yates algorithm so guaranteed characters aren't always at the start
  for (let i = passwordChars.length - 1; i > 0; i--) {
    const j = getSecureRandomInt(i + 1);
    [passwordChars[i], passwordChars[j]] = [passwordChars[j], passwordChars[i]];
  }

    return passwordChars.join('');
}

export default generatePassword;