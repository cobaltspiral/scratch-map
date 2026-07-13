'use client';

import dynamic from 'next/dynamic';

const ScratchMap = dynamic(() => import('./scratch-map'), { ssr: false });

export default function HomePage() {
    return (<ScratchMap />);
}