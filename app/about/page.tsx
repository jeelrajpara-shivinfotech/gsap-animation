import Reveal from '@/components/reveal/reveal'
import React from 'react'

function about() {
  const paragraph =
    "Sturdily beautiful. Warm, bright. Naturally comforting. Timelessly modern.";
  return (
    <div>
         <Reveal paragraph={paragraph}/>
    </div>
  )
}

export default about