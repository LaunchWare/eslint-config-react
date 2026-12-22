import path from "node:path"

import react from 'react'



export const OddFormatting = ( {names} ) => {
      const label = names.length>1 ? 'Names' : "Name" ;
  return <section className='names' title = {path.join(label,react.version)}>
        <h1>{ label }</h1>
    </section>
}
