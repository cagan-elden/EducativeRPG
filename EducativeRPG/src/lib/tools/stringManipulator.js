/*

create array literals from arrays for postgres

createArrayLiteral(["abc", "def"]) => "{'abc', 'def'}"

*/
let createArrayLiteral = (param) => {
    const arrayLiteral = param.map(item => `'${item.replace(/'/g, "''")}'`);

    return '{' + arrayLiteral + '}';
}

export default createArrayLiteral;