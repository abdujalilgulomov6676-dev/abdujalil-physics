const graphFunctions = {sin: Math.sin, cos: Math.cos, tan: Math.tan, sqrt: Math.sqrt,
  abs: Math.abs, exp: Math.exp, ln: Math.log, log: Math.log10};

export function parseGraphExpression(source) {
  const expression = source.trim().toLowerCase().replace(/[−–]/g, '-')
    .replace(/×/g, '*').replace(/÷/g, '/').replace(/π/g, 'pi')
    .replace(/^(?:y|f\s*\(\s*x\s*\))\s*=\s*/, '');
  const tokens = expression.match(/\d+(?:\.\d*)?|\.\d+|[a-z]+|[^\s]/g) ?? [];
  if (tokens.length > 150) throw new SyntaxError();
  let index = 0;
  const peek = () => tokens[index];
  function take(token) {
    if (peek() !== token) return false;
    index++;
    return true;
  }
  function group() {
    const evaluate = sum();
    if (!take(')')) throw new SyntaxError();
    return evaluate;
  }
  function atom() {
    if (take('(')) return group();
    const token = tokens[index++];
    if (token === 'x') return x => x;
    if (token === 'pi') return () => Math.PI;
    if (token === 'e') return () => Math.E;
    if (/^[\d.]+$/.test(token) && Number.isFinite(Number(token))) return () => Number(token);
    if (Object.hasOwn(graphFunctions, token) && take('(')) {
      const value = group();
      return x => graphFunctions[token](value(x));
    }
    throw new SyntaxError();
  }
  function signed() {
    if (take('+')) return signed();
    if (take('-')) {
      const value = signed();
      return x => -value(x);
    }
    const base = atom();
    if (!take('^')) return base;
    const power = signed();
    return x => base(x) ** power(x);
  }
  function product() {
    let value = signed();
    while (peek()) {
      const divide = take('/');
      if (!divide && !take('*') && !/^(?:\(|[a-z]|[\d.])/.test(peek())) break;
      const left = value;
      const right = signed();
      value = divide ? x => left(x) / right(x) : x => left(x) * right(x);
    }
    return value;
  }
  function sum() {
    let value = product();
    while (peek() === '+' || peek() === '-') {
      const subtract = take('-');
      if (!subtract) take('+');
      const left = value;
      const right = product();
      value = subtract ? x => left(x) - right(x) : x => left(x) + right(x);
    }
    return value;
  }
  const evaluate = sum();
  if (index !== tokens.length) throw new SyntaxError();
  return evaluate;
}
