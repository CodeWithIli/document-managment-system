import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import LogsService from "../services/logs.service";
import { PrimeNode } from "../types/treenode.type";

interface Log {
  username: string;
  action: string;
  createdAt: string;
}

interface LogTableProps {
  selectedDoc: PrimeNode | null;
  type: string;
}

const LogTable: React.FC<LogTableProps> = ({ selectedDoc, type }) => {
  const [logs, setLogs] = useState<Log[]>([]);

  useEffect(() => {
    if (selectedDoc?.data.id) {
      getLogs();
    }
  }, [selectedDoc?.data.id]);

  const getLogs = async () => {
    try {
      const response = await LogsService.findAll();
      const resultActions = response?.data?.items;

      if (!resultActions) {
        console.error("No logs found");
        return;
      }

      const res = resultActions
        .filter((el: any) => {
          if (type === "applications") {
            return (
              el.action.startsWith(`GET /${type}/${selectedDoc?.data.id}`) ||
              el.action.startsWith(`POST /${type}/${selectedDoc?.data.id}`) ||
              el.action.startsWith(`PUT /${type}/${selectedDoc?.data.id}`)
            );
          } else {
            return (
              el.action.startsWith(`GET /${type}/${selectedDoc?.data.id}`) ||
              el.action.startsWith(`POST /${type}/${selectedDoc?.data.id}`) ||
              el.action.startsWith(`PUT /${type}/${selectedDoc?.data.id}`)
            );
          }
        })
        .filter((el: any) => el.username !== "undefined");

      const filteredData = res.map((item: any) => {
        return {
          ...item,
          action: item.action.startsWith(`GET`)
            ? "Lexoi"
            : item.action.startsWith(`PUT`)
            ? "Modifikoi"
            : "Createi",
        };
      });
      setLogs(filteredData);
    } catch (error) {
      console.error("Error fetching logs", error);
    }
  };

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Përdorues</TableCell>
            <TableCell>Veprimi</TableCell>
            <TableCell>Data</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {logs.map((log) => (
            <TableRow key={log.createdAt}>
              <TableCell>{log.username}</TableCell>
              <TableCell>{log.action}</TableCell>
              <TableCell>{new Date(log.createdAt).toLocaleString()}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default LogTable;
