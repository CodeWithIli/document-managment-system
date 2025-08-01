import React from 'react'
import EditCellTable from '../../../shared/components/EditCellTable/EditCellTable'

const columns = [
  {
    title: 'Nr',
    dataIndex: 'nr',
    editable: true,
  },
  {
    title: 'Emertimi i dokumentit',
    dataIndex: 'name',
    editable: true,
  },
  {
    title: 'Data që mban dokumenti',
    dataIndex: 'date',
    editable: true,
  },
  {
    title: 'Sasia e fletëve',
    dataIndex: 'pagesAmount',
    editable: true,
  },
  {
    title: 'Nr. fletëve në dosje',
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
  type: 'inventari_dokumenteve',
  nr: ``,
  name: '',
  pages: '',
  date: ``,
  pagesAmount: '',
  pagesNumber: '',
  remarks: '',
}

function OrvMaterialsInventoryList(props) {
  return <EditCellTable dataSource={props.dataSource} postData={props.postData} addData={newData} columns={columns} />
}

export default OrvMaterialsInventoryList
