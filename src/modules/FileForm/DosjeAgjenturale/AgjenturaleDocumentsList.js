import React from 'react'
import EditCellTable from '../../../shared/components/EditCellTable/EditCellTable'

const columns = [
  {
    title: 'Nr',
    dataIndex: 'nr',
    editable: true,
  },
  {
    title: 'Emertimi i dok',
    dataIndex: 'name',
    editable: true,
  },
  {
    title: 'Data',
    dataIndex: 'date',
    editable: true,
  },
  {
    title: 'Sasia e fleteve',
    dataIndex: 'pagesAmount',
    editable: true,
  },
  {
    title: 'Nr i fleteve',
    dataIndex: 'pagesNumber',
    editable: true,
  },
  {
    title: 'Perfundimi',
    dataIndex: 'conclusion',
    editable: true,
  },
]
const newData = {
  type: 'dokumentet',
  name: '',
  nr: '',
  date: '',
  pagesAmount: '',
  pagesNumber: '',
  conclusion: '',
}

function AgjenturaleDocumentsList(props) {
  return <EditCellTable dataSource={props.dataSource} postData={props.postData} addData={newData} columns={columns} />
}

export default AgjenturaleDocumentsList
