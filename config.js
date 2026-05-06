// CONFIGURAÇÃO DO DASHBOARD
// Edite apenas este arquivo para personalizar para cada cliente

const CONFIG = {
    // DADOS DO CLIENTE
    cliente: {
        nome: "Concessionária Premium SP",
        setor: "Veículos de Luxo",
        instagram: "@concessionariaXYZ",
        telefone: "(11) 99999-9999",
        whatsapp: "5511999999999"
    },
    
    // MÉTRICAS DO DASHBOARD
    metricas: {
        score: 72,
        gaps_criticos: 3,
        oportunidades: 5,
        prioridades: 2
    },
    
    // ANÁLISE DE PERFIL
    analise: {
        posts_mes: 6,
        stories_semana: 2,
        reels_mes: 3,
        engajamento: 0.8,
        tempo_resposta_horas: 6,
        depoimentos: 0,
        google_nota: 4.2,
        google_avaliacoes: 15
    },
    
    // LINKS EXTERNOS
    links: {
        drive_folder: "https://drive.google.com/drive/folders/SUBSTITUIR_ID_AQUI",
        instagram: "https://instagram.com/concessionariaXYZ"
    }
};

// Exportar configuração
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
