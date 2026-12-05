import React from 'react';
export default function ShowData({ data }) {
  return <dl>{Object.entries(data).map(([key, value]) => <React.Fragment key={key}><dt>{key === 'name' ? 'Name' : key === 'reason' ? 'Reason' : key}</dt><dd>{String(value)}</dd></React.Fragment>)}</dl>;
}
