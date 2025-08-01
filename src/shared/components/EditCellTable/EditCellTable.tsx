import React, {
  forwardRef,
  useState,
  useRef,
  useEffect,
  useImperativeHandle,
} from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Paper,
} from "@mui/material";
import { Add, Delete, Save } from "@mui/icons-material";
import groupsService from "../../../services/groups.service";

const EditCellTable = forwardRef((props: any, ref) => {
  const [dataSource, setDataSource] = useState([]);
  const [editingKey, setEditingKey] = useState(null);
  const [editRow, setEditRow] = useState<any>({});
  const [confirmDelete, setConfirmDelete] = useState<{
    open: boolean;
    record: any;
  }>({
    open: false,
    record: null,
  });
  const [count, setCount] = useState(2);

  useEffect(() => {
    setDataSource(props.dataSource || []);
  }, [props.dataSource]);

  useImperativeHandle(ref, () => ({
    handleAddValues,
    handleSave,
  }));

  const handleDelete = async () => {
    let newData;

    if (confirmDelete.record.id) {
      const response = await groupsService.deleteFolderDetails(
        confirmDelete.record.id
      );
      newData = response.data.data;
    } else {
      newData = dataSource.filter(
        (item: any) => item.key !== confirmDelete.record.key
      );
    }

    setDataSource(newData);
    props.postData(newData);
    setConfirmDelete({ open: false, record: null });
  };

  const handleEdit = (record: any) => {
    setEditingKey(record.key);
    setEditRow({ ...record });
  };

  const handleInputChange = (e: any, field: any) => {
    setEditRow({ ...editRow, [field]: e.target.value });
  };

  const handleSave = () => {
    const newData: any = [...dataSource];
    const index = newData.findIndex((item: any) => item.key === editingKey);
    if (index > -1) {
      const updated = { ...newData[index], ...editRow };
      newData.splice(index, 1, updated);
      setDataSource(newData);
      props.postData(newData);
    }
    setEditingKey(null);
    setEditRow({});
  };

  const handleAdd = () => {
    const newData = {
      key: Date.now() + count,
      ...props.addData,
    };
    const updatedData: any = [...dataSource, newData];
    setDataSource(updatedData);
    setCount(count + 1);
    props.postData(updatedData);
  };

  const handleAddValues = (values: any) => {
    const newData = {
      key: Date.now() + count,
      ...values,
    };
    const updatedData: any = [...dataSource, newData];
    setDataSource(updatedData);
    setCount(count + 1);
    props.postData(updatedData);
  };

  const renderCell = (row: any, column: any) => {
    if (editingKey === row.key && column.editable) {
      return (
        <TextField
          fullWidth
          value={editRow[column.dataIndex] || ""}
          onChange={(e) => handleInputChange(e, column.dataIndex)}
          onBlur={handleSave}
          variant="standard"
        />
      );
    }

    return (
      <Box
        onClick={() => column.editable && handleEdit(row)}
        sx={{ cursor: column.editable ? "pointer" : "default" }}
      >
        {row[column.dataIndex]}
      </Box>
    );
  };

  const mergedColumns = (props.columns || []).concat([
    {
      title: "Actions",
      dataIndex: "operation",
      render: (_: any, record: any) => (
        <>
          <IconButton
            color="error"
            onClick={() => setConfirmDelete({ open: true, record })}
          >
            <Delete />
          </IconButton>
        </>
      ),
    },
  ]);

  return (
    <Box>
      {!props.addButton && (
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleAdd}
          sx={{ mb: 1, ml: "50%" }}
        >
          Shto rekord
        </Button>
      )}

      <TableContainer component={Paper}>
        <Table size="small">
          <TableHead>
            <TableRow>
              {mergedColumns.map((col: any) => (
                <TableCell key={col.dataIndex || col.title}>
                  {col.title}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {dataSource.map((row: any) => (
              <TableRow key={row.key}>
                {mergedColumns.map((col: any) => (
                  <TableCell key={col.dataIndex}>
                    {col.render ? col.render(null, row) : renderCell(row, col)}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog
        open={confirmDelete.open}
        onClose={() => setConfirmDelete({ open: false, record: null })}
      >
        <DialogTitle>A jeni të sigurt?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Dëshironi të fshini këtë rresht?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setConfirmDelete({ open: false, record: null })}
          >
            Anulo
          </Button>
          <Button color="error" onClick={handleDelete}>
            Fshi
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
});

export default EditCellTable;
