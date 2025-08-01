import React from 'react'
import EditCellTable from '../../../shared/components/EditCellTable/EditCellTable'

const columns = [
  {
    title: 'Nr. rendor',
    dataIndex: 'ordinalNr',
    editable: true,
  },
  {
    title: 'Emri mbiemri',
    dataIndex: 'fullname',
    editable: true,
  },
  {
    title: 'Nr i fletës që implikohet',
    dataIndex: 'knownPage',
    editable: true,
  },
  {
    title: 'Kategoria',
    dataIndex: 'category',
    editable: true,
  },
  {
    title: 'Si karakterizohet qëndrimi politik dhe rrethanat e njohjes',
    dataIndex: 'politicalAttitude',
    editable: true,
  },
]
const newData = {
  type: 'te_implikuarit',
  ordinalNr: '',
  knownPage: '',
  politicalAttitude: '',
  fullname: '',
  category: ``,
}
// Lista e personave qe impikohen ne veprimet e objekti
function ObjektiPersonsActionList(props) {
  return <EditCellTable dataSource={props.dataSource} postData={props.postData} addData={newData} columns={columns} />
}

export default ObjektiPersonsActionList
