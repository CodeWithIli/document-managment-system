import React from 'react'
import EditCellTable from '../../../shared/components/EditCellTable/EditCellTable'

const columns = [
  {
    title: 'Nr.rendor',
    dataIndex: 'ordinalNr',
    editable: true,
  },
  {
    title: 'Nr',
    dataIndex: 'nr',
    editable: true,
  },
  {
    title: 'Data',
    dataIndex: 'date',
    editable: true,
  },
  {
    title: 'Lloji i akteve',
    dataIndex: 'actionsType',
    editable: true,
  },
]
const newData = {
  type: 'dokumentet',
  ordinalNr: ``,
  nr: '',
  date: ``,
  actionsType: '',
}

function ProblemitDocumentsList(props) {
  return <EditCellTable dataSource={props.dataSource} postData={props.postData} addData={newData} columns={columns} />
}

export default ProblemitDocumentsList
