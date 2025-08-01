// Enhanced dummy data for folder tree showcase
import { TreeNode } from "primereact/treenode";

const dummyFolders: TreeNode[] = [
    {
        key: "1",
        label: "Root Folder",
        data: {
            id: 1,
            name: "Root Folder",
            title: "Root Folder",
            isDirectory: true,
            type: "fond",
            items: [
                {
                    id: 2,
                    name: "Subfolder A",
                    title: "Subfolder A",
                    isDirectory: true,
                    type: "folder",
                    items: [],
                },
                {
                    id: 3,
                    name: "Document 1",
                    title: "Document 1",
                    isDirectory: false,
                    type: "file",
                    url: "/dummy/document1.pdf",
                },
                {
                    id: 4,
                    name: "Subfolder B",
                    title: "Subfolder B",
                    isDirectory: true,
                    type: "folder",
                    items: [],
                },
            ],
        },
        children: [
            {
                key: "2",
                label: "Subfolder A",
                data: {
                    id: 2,
                    name: "Subfolder A",
                    title: "Subfolder A",
                    isDirectory: true,
                    type: "folder",
                    items: [
                        {
                            id: 5,
                            name: "Document 2",
                            title: "Document 2",
                            isDirectory: false,
                            type: "file",
                            url: "/dummy/document2.pdf",
                        },
                        {
                            id: 6,
                            name: "Image 1",
                            title: "Image 1",
                            isDirectory: false,
                            type: "image",
                            url: "/dummy/image1.png",
                        },
                    ],
                },
                children: [
                    {
                        key: "5",
                        label: "Document 2",
                        data: {
                            id: 5,
                            name: "Document 2",
                            title: "Document 2",
                            isDirectory: false,
                            type: "file",
                            url: "/dummy/document2.pdf",
                        },
                        children: [],
                    },
                    {
                        key: "6",
                        label: "Image 1",
                        data: {
                            id: 6,
                            name: "Image 1",
                            title: "Image 1",
                            isDirectory: false,
                            type: "image",
                            url: "/dummy/image1.png",
                        },
                        children: [],
                    },
                ],
            },
            {
                key: "3",
                label: "Document 1",
                data: {
                    id: 3,
                    name: "Document 1",
                    title: "Document 1",
                    isDirectory: false,
                    type: "file",
                    url: "/dummy/document1.pdf",
                },
                children: [],
            },
            {
                key: "4",
                label: "Subfolder B",
                data: {
                    id: 4,
                    name: "Subfolder B",
                    title: "Subfolder B",
                    isDirectory: true,
                    type: "folder",
                    items: [
                        {
                            id: 7,
                            name: "Presentation",
                            title: "Presentation",
                            isDirectory: false,
                            type: "ppt",
                            url: "/dummy/presentation.pptx",
                        },
                        {
                            id: 8,
                            name: "Notes",
                            title: "Notes",
                            isDirectory: false,
                            type: "txt",
                            url: "/dummy/notes.txt",
                        },
                    ],
                },
                children: [
                    {
                        key: "7",
                        label: "📊 Presentation",
                        data: {
                            id: 7,
                            name: "Presentation",
                            title: "Presentation",
                            isDirectory: false,
                            type: "ppt",
                            url: "/dummy/presentation.pptx",
                        },
                        children: [],
                    },
                    {
                        key: "8",
                        label: "📝 Notes",
                        data: {
                            id: 8,
                            name: "Notes",
                            title: "Notes",
                            isDirectory: false,
                            type: "txt",
                            url: "/dummy/notes.txt",
                        },
                        children: [],
                    },
                ],
            },
        ],
    },
];

export default dummyFolders;
