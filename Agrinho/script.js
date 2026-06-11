document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll('.counter');
    const speed = 60; // Quanto menor o número, mais rápida é a contagem

    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;

            // Incremento calculado baseado no alvo
            const inc = Math.ceil(target / speed);

            // Verifica se o valor atual é menor que o alvo
            if (count < target) {
                // Adiciona o incremento
                counter.innerText = count + inc > target ? target : count + inc;
                // Executa a função novamente em 20 milissegundos
                setTimeout(updateCount, 20);
            } else {
                counter.innerText = target;
            }
        };

        updateCount();
    });
});
