import { useState } from 'react';
import { LuFileText } from 'react-icons/lu';
import TerminalContainer from '../TerminalContainer';
import TerminalSimpleContainer from '../TerminalSimpleContainer';
import projects from "../../data/Projects.json"
import TerminalText from '../TerminalText';
import { useLanguage } from '../../contexts/LanguageContext'
import glosario from "../../data/Glossarias.json"


interface FileItem {
    id: string;
    permissions: string;
    links: number;
    owner: string;
    size: string;
    modified: string;
    name: string;
    type?: 'executable' | 'binary' | 'log' | 'patch';
}

const mockFiles: FileItem[] = [
    {
        id: '1',
        permissions: '-rwxr-xr-x',
        links: 1,
        owner: 'stitch',
        size: '4.2KB',
        modified: 'Oct 12',
        name: 'Neural_Core.v3*',
        type: 'executable',
    },
    {
        id: '2',
        permissions: '-rwxr-xr-x',
        links: 1,
        owner: 'stitch',
        size: '2.1KB',
        modified: 'Sep 28',
        name: 'BINARY Void_Te...',
        type: 'binary',
    },
    {
        id: '3',
        permissions: '-rw-r--r--',
        links: 1,
        owner: 'stitch',
        size: '856B',
        modified: 'Aug 15',
        name: 'Flux_Cache.log',
        type: 'log',
    },
    {
        id: '4',
        permissions: '-rw-r--r--',
        links: 1,
        owner: 'stitch',
        size: '12KB',
        modified: 'Jul 02',
        name: 'Kernel_Style.pat...',
        type: 'patch',
    },
];

export const ProjectShower = () => {
    const { language } = useLanguage();


    const FileExplorer = () => {
        const [selectedId, setSelectedId] = useState<string>('1');

        return (
            <TerminalContainer>
                <div className="w-full max-w-4xl bg-[#0b1015] p-6 font-mono text-sm border border-slate-800 rounded-md shadow-2xl overflow-x-auto">
                    {/* Header Tabla (Suma 12 columnas: 4 + 1 + 2 + 2 + 3) */}
                    <div className="grid grid-cols-12 gap-2 pb-3 mb-2 border-b border-slate-800 text-xs text-slate-500 font-semibold tracking-wider uppercase select-none">
                        <div className="col-span-3">{language === "es" ? glosario.eng.filters[0] : glosario.esp.filters[0]}</div>
                        <div className="col-span-1 text-center">{language === "es" ? glosario.eng.filters[1] : glosario.esp.filters[1]}</div>
                        <div className="col-span-2">{language === "es" ? glosario.eng.filters[2] : glosario.esp.filters[2]}</div>
                        <div className="col-span-2">{language === "es" ? glosario.eng.filters[3] : glosario.esp.filters[3]}</div>
                        <div className="col-span-2">{language === "es" ? glosario.eng.filters[4] : glosario.esp.filters[4]}</div>
                        <div className="col-span-2">{language === "es" ? glosario.eng.filters[5] : glosario.esp.filters[5]}</div>
                    </div>

                    {/* Filas de Archivos */}
                    <div className="space-y-1">
                        {mockFiles.map((file) => {
                            const isSelected = selectedId === file.id;

                            return (
                                <div
                                    key={file.id}
                                    onClick={() => setSelectedId(file.id)}
                                    className={`grid grid-cols-12 gap-2 items-center py-2 px-2 cursor-pointer transition-colors border-l-2 ${isSelected
                                        ? 'bg-[#3fb950]/30 border-[#3fb950] text-[#3fb950]'
                                        : 'border-transparent text-slate-400 hover:bg-slate-900/50'
                                        }`}
                                >
                                    {/* Name + Icon */}
                                    <div className="col-span-3 flex items-center truncate">
                                        <LuFileText className="w-4 h-4 text-[#3fb950] inline-block mr-2 shrink-0" />
                                        <span
                                            className={`truncate ${isSelected
                                                ? 'font-bold text-[#3fb950]'
                                                : 'text-slate-200'
                                                }`}
                                        >
                                            {file.name}
                                        </span>
                                    </div>

                                    {/* Links */}
                                    <div className="col-span-1 text-center text-slate-300">
                                        {file.links}
                                    </div>

                                    {/* Owner */}
                                    <div className="col-span-2 text-[#3fb950] font-medium">
                                        {file.owner}
                                    </div>

                                    {/* Size */}
                                    <div className="col-span-2 text-slate-300">{file.size}</div>

                                    {/* Modified */}
                                    <div className="col-span-2 text-slate-300 whitespace-nowrap">
                                        {file.modified}
                                    </div>

                                    {/* State */}
                                    <div className="col-span-2 text-[#657fa1] whitespace-nowrap">
                                        <p>STATE</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </TerminalContainer>
        );
    };

    const ProjectExposer = () => {

        const getImageUrl = (name: any) => {
            return new URL(`../../assets/${name}`, import.meta.url).href;
        };

        return (
            <TerminalSimpleContainer title='project-viewer.sh'>
                <div className='flex flex-col gap-6 max-w-[350px]'>
                    <div className='flex flex-col items-center justify-content'>
                        <img src={getImageUrl(projects.img)} className='max-w-[275px] min-w-[150px] border border-[#3fb950]' />
                    </div>
                    <div>
                        <p className='text-xl text-[#3fb950]'>{projects.name}</p>
                    </div>
                    <div>
                        <p className='text-sm'>{projects.desc}</p>
                    </div>
                    <div className='flex flex-col-3 gap-4'>
                        {projects.tech.map((langs) => (
                            <div key={langs} className='border border-[#657fa1] px-4 py-2 bg-[#657fa1]/25'>
                                <p>{langs}</p>
                            </div>
                        ))}
                    </div>
                </div>

            </TerminalSimpleContainer>
        )
    }

    const Title = () => {

        return (
            <div className='flex flex-col gap-2 py-8 w-full justify-center items-center'>
                <TerminalText size="24">{language === "es" ? glosario.eng.nav[1] : glosario.esp.nav[1]}</TerminalText>
                <p className='text-xl text-gray-500'>{language === "es" ? glosario.eng.title3 : glosario.esp.title3}</p>
            </div>
        )
    }



    return (
        <div className="w-full max-w-6xl mx-auto px-4 py-8 flex flex-col items-center">
            {/* Título centrado arriba */}
            <div className="mb-8 text-center">
                <Title />
            </div>

            {/* Grilla acotada: FileExplorer a la izquierda, ProjectExposer a la derecha */}
            <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start justify-center">
                {/* Columna Izquierda: Explorador de Archivos */}
                <div className="lg:col-span-7 flex flex-col w-full">
                    <FileExplorer />
                </div>

                {/* Columna Derecha: Detalles/Previsualización del Proyecto */}
                <div className="lg:col-span-5 flex flex-col w-full">
                    <ProjectExposer />
                </div>
            </div>
        </div>
    );
};

