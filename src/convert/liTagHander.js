module.exports = {
  checkIsAllowed: (context, {tag}) =>  tag === 'li',
  before: (context) => {
    context.commands.push({name: 'print', data: `■ `});
    return context;
  },
  after: (context) => {
    context.commands.push({name: 'newLine'});
    return context;
  },
  sanitizeHtml: {
    allowedTags: ['li'],
  },
};