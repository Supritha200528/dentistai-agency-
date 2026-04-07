import React from 'react';

const AIWidget: React.FC = () => {
  return (
    <elevenlabs-convai
      agent-id="agent_7701knhzd7k6fmda8824h9fnt75r"
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        zIndex: 9999,
      }}
    ></elevenlabs-convai>
  );
};

export default AIWidget;
