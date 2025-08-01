import React from 'react'
import EditCellTable from '../../../shared/components/EditCellTable/EditCellTable'

const columns = [
  {
    title: 'Nr. rendor',
    dataIndex: 'ordinalNr',
    editable: true,
  },
  {
    title: 'Dega(seksioni)',
    dataIndex: 'branch',
    editable: true,
  },
  {
    title: 'Emri mbiemri',
    dataIndex: 'fullname',
    editable: true,
  },
  {
    title: 'Data e dorezimit',
    dataIndex: 'date',
    editable: true,
  },
]
const newData = {
  type: 'punetoret_operativ_qe_kane_ne_ngarkim',
  ordinalNr: '',
  branch: ``,
  fullname: '',
  date: ``,
}

function PersonaleWorkersList(props) {
  return <EditCellTable dataSource={props.dataSource} postData={props.postData} addData={newData} columns={columns} />
}

export default PersonaleWorkersList
