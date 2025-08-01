import React from 'react'
import EditCellTable from '../../../shared/components/EditCellTable/EditCellTable'

const columns = [
  {
    title: 'Nr',
    dataIndex: 'nr',
    editable: true,
  },
  {
    title: 'Pseudonimi i B.P',
    dataIndex: 'bpNickname',
    editable: true,
  },
  {
    title: 'Nr. dosjes personale',
    dataIndex: 'personalFolderNr',
    editable: true,
  },
  {
    title: 'Kategoria',
    dataIndex: 'category',
    editable: true,
  },
  {
    title: 'Ndryshimet',
    dataIndex: 'changes',
    editable: true,
  },
]
const newData = {
  type: 'pseudonimet_bp',
  nr: '',
  bpNickname: ``,
  personalFolderNr: '',
  category: ``,
  changes: '',
}

function FormulareNicknamesList(props) {
  return <EditCellTable dataSource={props.dataSource} postData={props.postData} addData={newData} columns={columns} />
}

export default FormulareNicknamesList
