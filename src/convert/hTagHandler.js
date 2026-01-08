let textSizes = [5, 4, 3, 2, 1, 1, 1];

module.exports = {
  checkIsAllowed: (context, {tag, node}) => {
    if (['h1', 'h2','h3','h4','h5','h6','h7'].includes(tag)){
      fontSize = textSizes[parseInt(tag[1])-1]
      return true
    }
    return false 
  },
  before: (context) => {
    context.commands.push({name: 'setTextSize', data: fontSize, data2: fontSize});
    return context;
  },
  after: (context) => {
    context.commands.push({name: 'newLine'});
    context.commands.push({name: 'newLine'});
    context.commands.push({name: 'setTextNormal'});
    return context;
  },
  sanitizeHtml: {
    allowedTags: ['h1', 'h2','h3','h4','h5','h6','h7'],
  },
};