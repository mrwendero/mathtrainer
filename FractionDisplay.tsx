import React from 'react';
import 'katex/dist/katex.min.css';
import { InlineMath } from 'react-katex';

interface Props {
    expression: string;
}

const FractionDisplay: React.FC<Props> = ({ expression }) => {
    const latex = expression
        .replace(/(\d+)\/(\d+)/g, '\\frac{$1}{$2}')
        .replace(/\*/g, '\\cdot');
    return <InlineMath math={latex} />;
};

export default FractionDisplay;