import Hero from '@/components/hero';
import Image from 'next/image';
import reliabilityImg from 'public/reliability.jpg'

export default function ReliabilityPage() {
  return (
    <Hero 
      imgData={reliabilityImg} 
      imgAlt="welding" 
      title="Super high reliability hosting." 
    />
  );
}
 