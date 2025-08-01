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
    title: 'Nr. i faqeve',
    dataIndex: 'pagesAmount',
    editable: true,
  },
  {
    title: 'Data',
    dataIndex: 'date',
    editable: true,
  },
  {
    title: 'Nr i fleteve',
    dataIndex: 'pagesNumber',
    editable: true,
  },
  {
    title: 'Vërejtje',
    dataIndex: 'remarks',
    editable: true,
  },
]
const newData = {
  type: 'dokumentet',
  name: '',
  nr: '',
  date: ``,
  pagesAmount: '',
  pagesNumber: '',
  remarks: '',
}

function PersonaleDocumentsList(props) {
  return <EditCellTable dataSource={props.dataSource} postData={props.postData} addData={newData} columns={columns} />
}

export default PersonaleDocumentsList
