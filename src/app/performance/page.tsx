import Hero from '@/components/hero';
import Image from 'next/image';
import performanceImg from 'public/performance.jpg'

export default function PerformancePage() {
  return (
    <Hero 
      imgData={performanceImg} 
      imgAlt="welding" 
      title="We serve high performance applications." 
    />
  );
}
 