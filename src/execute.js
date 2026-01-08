const convert = require('./convert');

module.exports = async (printer, html, isCut = true) => {
  const commands = await convert(html, printer.config.characterSet);

  for(let i=0;i<commands.length;i++) {
    const {name, data, isAwait, ...attributes} = commands[i];

    // console.log(data, attributes.data2)
    // console.log(name)
    // console.log(name === 'setTextSize')
    // TODO it makes no sense to check isAwait - we can use await by default
    if(isAwait) {
      if(name === "setTextSize"){
        await printer[name](data, attributes.data2);
      } else {
        await printer[name](data, attributes);
      }
      
    } else {
      if(name === "setTextSize"){
        printer[name](data, attributes.data2);
      } else {
        printer[name](data, attributes);
      }
    }
  }

  if(isCut) {
    printer.cut();
  }

  return printer.execute();
};