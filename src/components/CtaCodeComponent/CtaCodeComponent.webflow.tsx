// Prop types reference: https://developers.webflow.com/code-components/reference/prop-types

import { declareComponent } from '@webflow/react';
import { props } from '@webflow/data-types';
import { CtaCodeComponent } from './CtaCodeComponent';

export default declareComponent(CtaCodeComponent, {
  name: 'CtaCodeComponent',
  description:
    'Full-width CTA button. On hover: text dims to 70% opacity and icon switches from right-arrow to diagonal-arrow.',
  group: 'Components',
  options: {
    ssr: false,
  },
  props: {
    title: props.Text({
      name: 'Title',
      defaultValue: 'EMPIEZA TU PROYECTO',
    }),
    href: props.Text({
      name: 'Href',
      defaultValue: '#',
    }),
    variant: props.Variant({
      name: 'Variant',
      defaultValue: 'black',
      options: ['black', 'light', 'white'],
    }),
  },
});
