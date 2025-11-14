const replies = [
  "Hello! This is a mock AI response.",
  "How can I help you today?",
  "Here's a detailed answer to your question. [mock]",
  "Sure! Here is some mock table data:",
];

function getReply(message) {
  // Return different mock replies based on text
  if (message.toLowerCase().includes('table')) {
    return {
      type: 'table',
      data: [
        { Name: 'Alpha', Value: 123 },
        { Name: 'Beta', Value: 456 },
      ],
    };
  }
  return { type: 'text', data: replies[message.length % replies.length] };
}

module.exports = { getReply };