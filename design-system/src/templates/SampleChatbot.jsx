import { useEffect, useState } from 'react';
import { AiChatbot } from '../components';

// Stands in for the assistant: it knows two questions.
const answerFor = async (question) => {
  await new Promise((resolve) => setTimeout(resolve, 900));
  if (/pregnan|ear tag/i.test(question)) {
    return {
      intro: "You asked for a list of the ear tags for the pregnant animals on your ranch. I pulled together the details for you.\n\nHere's what I found:",
      table: { columns: ['Ear Tag', 'Display Name'], rows: [['C2117', 'Hey'], ['C2118', 'Hic'], ['C2119', 'Hid'], ['H2061', 'Lot'], ['4028777', 'None'], ['EAR002', 'None']] },
      text: "It looks like there are a few animals with no display names, but they're still part of the pregnant group.\n\nSince the results might not show everything, keep in mind there could be more pregnant animals on the ranch.",
    };
  }
  if (/activit|today/i.test(question)) return "Looks like you were asking for a summary of today's activities, but there's nothing showing up in the records.\n\nHere are a few things to consider:\n\n• Check the logs: Make sure everything is being recorded properly.\n• Look for updates: Sometimes activities might not get entered right away.\n• Review past days: If today's quiet, maybe see what's been happening recently.";
  return 'This is a sample assistant. Try "Which animals are pregnant?" or "What activities happened today?"';
};

// Inside a frame, as the published page is, files can only be saved through the viewer, and not for everyone.
export function SampleChatbot(props) {
  const [save, setSave] = useState(() => (window.parent !== window ? null : undefined));
  useEffect(() => {
    window.claude?.use?.('downloads').then((d) => d && setSave(() => (file) => d.save(file).catch(console.error)), console.error);
  }, []);
  return <AiChatbot {...props} onAsk={answerFor} onDownload={save} />;
}
