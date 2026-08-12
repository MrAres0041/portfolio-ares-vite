import { useState, type ChangeEvent, type FormEvent } from 'react';
import TerminalContainer from '../TerminalContainer';
import TerminalText from '../TerminalText';
import { useLanguage } from '../../contexts/LanguageContext'
import glosario from "../../data/Glossarias.json"

const ContactForm = () => {


    return (
        /* Contenedor principal acotado y centrado */
        <div className="w-full max-w-6xl mx-auto px-4 py-8 flex flex-col items-center">
            <div className="mb-8 text-center">
                <Title />
            </div>
            <Form />
        </div>
    );
};

// Si tenés una interfaz definida para el estado del formulario:
interface FormValues {
    name: string;
    email: string;
    message: string;
}

const Form = () => {

    const { language } = useLanguage();

    const [formData, setFormData] = useState<FormValues>({
        name: '',
        email: '',
        message: '',
    });

    const [result, setResult] = useState<string>("");
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const form = event.currentTarget;
        setIsSubmitting(true);
        setResult("EXECUTING_SCRIPT...");

        const formDataToSend = new FormData(form);
        formDataToSend.append("access_key", "e1868ba7-c689-4e2b-878f-eeb3f4c4ae91");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formDataToSend,
            });

            const data = await response.json();

            if (data.success) {
                setResult("SUCCESS: Message sent successfully.");
                setFormData({ name: '', email: '', message: '' });
                form.reset();
            } else {
                setResult(`ERROR: ${data.message || "Failed to send message."}`);
            }
        } catch (error) {
            setResult("ERROR: Network or server error.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleReset = () => {
        setResult("");
    };

    const isSuccess = result.startsWith("SUCCESS");
    const isError = result.startsWith("ERROR");

    return (
        <TerminalContainer>
            {isSuccess ? (
                /* Pantalla de Feedback / Éxito */
                <div className="p-8 md:p-12 flex flex-col items-center justify-center text-center gap-6 animate-fade-in">
                    <div className="w-16 h-16 rounded-full bg-[#3fb950]/10 border border-[#3fb950] flex items-center justify-center text-[#3fb950] text-2xl shadow-[0_0_20px_rgba(63,185,80,0.2)]">
                        ✓
                    </div>

                    <div className="space-y-2">
                        <h3 className="text-[#3fb950] text-xl font-bold font-mono tracking-wide">
                            {language === "es" ? "STATUS_CODE: 200 OK" : "STATUS_CODE: 200 OK"}
                        </h3>
                        <p className="text-[#c9d1d9] text-base font-medium">
                            {language === "es"
                                ? "Message sent successfully!"
                                : "¡Mensaje enviado con éxito!"}
                        </p>
                        <p className="text-[#8b949e] text-xs font-mono">
                            {language === "es"
                                ? "process_exit_code: 0 (SUCCESS)"
                                : "process_exit_code: 0 (ÉXITO)"}
                        </p>
                    </div>

                    <div className="pt-4 border-t border-[#232a2e]/80 w-full flex justify-center">
                        <button
                            type="button"
                            onClick={handleReset}
                            className="px-6 py-2.5 border border-[#3fb950] text-[#3fb950] hover:bg-[#3fb950]/10 hover:shadow-[0_0_12px_rgba(63,185,80,0.25)] transition-all duration-200 text-xs tracking-wider uppercase font-bold rounded-sm"
                        >
                            {language === "es" ? "RUN_SEND_AGAIN" : "RUN_ENVIAR_OTRO"}
                        </button>
                    </div>
                </div>
            ) : (
                /* Formulario principal */
                <form onSubmit={onSubmit} className="p-6 md:p-8 flex flex-col gap-6">

                    {/* Comentario CSS/JS */}
                    <p className="text-[#546e7a] text-sm">
                        {language === "es" ? glosario.eng.query[0] : glosario.esp.query[0]}
                    </p>

                    {/* Alerta de error si falla el API */}
                    {isError && (
                        <div className="p-3 bg-[#f85149]/10 border border-[#f85149]/40 text-[#f85149] text-xs font-mono rounded-sm">
                            [ERROR]: {result.replace("ERROR: ", "")}
                        </div>
                    )}

                    {/* Fila de Nombre y Email */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {/* Campo "name" */}
                        <div className="flex flex-col gap-2">
                            <label htmlFor="name" className="text-[#3fb950] text-sm font-semibold">
                                {language === "es" ? '"name"' : '"nombre"'}:
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder={language === "es" ? glosario.eng.query[1] : glosario.esp.query[1]}
                                required
                                disabled={isSubmitting}
                                className="w-full bg-[#0d131a] border border-[#232a2e] rounded-sm px-4 py-3 text-[#c9d1d9] placeholder-[#485662] focus:outline-none focus:border-[#3fb950] transition-colors text-sm disabled:opacity-50"
                            />
                        </div>

                        {/* Campo "email" */}
                        <div className="flex flex-col gap-2">
                            <label htmlFor="email" className="text-[#3fb950] text-sm font-semibold">
                                "email":
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder={language === "es" ? glosario.eng.query[2] : glosario.esp.query[2]}
                                required
                                disabled={isSubmitting}
                                className="w-full bg-[#0d131a] border border-[#232a2e] rounded-sm px-4 py-3 text-[#c9d1d9] placeholder-[#485662] focus:outline-none focus:border-[#3fb950] transition-colors text-sm disabled:opacity-50"
                            />
                        </div>

                    </div>

                    {/* Campo "message" */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="message" className="text-[#3fb950] text-sm font-semibold">
                            {language === "es" ? '"message"' : '"mensaje"'}:
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            rows={6}
                            value={formData.message}
                            onChange={handleChange}
                            placeholder={language === "es" ? glosario.eng.query[3] : glosario.esp.query[3]}
                            required
                            disabled={isSubmitting}
                            className="w-full bg-[#0d131a] border border-[#232a2e] rounded-sm p-4 text-[#c9d1d9] placeholder-[#485662] focus:outline-none focus:border-[#3fb950] transition-colors text-sm resize-none disabled:opacity-50"
                        />
                    </div>

                    {/* Footer de la terminal: Prompt a la izquierda, Botón a la derecha */}
                    <div className="pt-4 border-t border-[#232a2e]/60 flex flex-col sm:flex-row items-center justify-between gap-4 mt-2">
                        <div className="text-sm text-[#8b949e] font-mono">
                            [<span className="text-[#3fb950]">user@portfolio</span> ~]$
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full sm:w-auto px-6 py-2.5 border border-[#3fb950] text-[#3fb950] hover:bg-[#3fb950]/10 hover:shadow-[0_0_12px_rgba(63,185,80,0.25)] transition-all duration-200 text-xs tracking-wider uppercase font-bold rounded-sm disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isSubmitting
                                ? (language === "es" ? "EXECUTING..." : "EJECUTANDO...")
                                : (language === "es" ? "RUN_SEND_SCRIPT" : "RUN_ENVIAR_SCRIPT")}
                        </button>
                    </div>

                </form>
            )}
        </TerminalContainer>
    );
};


const Title = () => {
    const { language } = useLanguage();

    return (
        <div className='flex flex-col gap-2 px-56 py-8 w-full justify-center items-center'>
            <TerminalText size="24">{language === "es" ? glosario.eng.nav[2] : glosario.esp.nav[2]}:</TerminalText>
            <p className='text-xl text-gray-500'>{language === "es" ? glosario.eng.title2 : glosario.esp.title2}</p>
        </div>
    )
}


export default ContactForm;