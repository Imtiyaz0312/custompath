// src/lib/metaPixel.js

import ReactPixel from 'react-facebook-pixel'

const options = {
  autoConfig: true,
  debug: false,
}

ReactPixel.init('1334572162167514', {}, options)

export default ReactPixel

