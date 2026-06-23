import React from 'react';
import iconNotFound from '../../assets/img/icon-notfound.webp';

const EmptyList = props => {
    return (
        <li className="no-yokai-wrapper"><img alt="not found" className="icon-notfound" src={iconNotFound} />No yo-kais found!</li>
    )
  }
  
  export default EmptyList;