   

        document.addEventListener('DOMContentLoaded', function() {
            
            const display = document.getElementById('display');
            const statusImage = document.getElementById('statusImage');
            const buttons = document.querySelectorAll('.btn-calc');

            // URL Gambar Status Baru
            const imgNormal = 'https://placehold.co/400x80/DC2626/FFFFFF?text=Modifikasi+Kalkulator';
            const imgSuccess = 'https://placehold.co/400x80/10B981/FFFFFF?text=HITUNGAN+SUKSES'; // Hijau 500
            const imgError = 'https://placehold.co/400x80/EF4444/FFFFFF?text=SINTAKS+ERROR'; // Merah 500
            const imgSqrt = 'https://placehold.co/400x80/FBBF24/000000?text=AKAR+KUADRAT+MODE'; // Kuning 400

            function changeImage(state) {
                if (state === 'success') {
                    statusImage.src = imgSuccess;
                    statusImage.alt = "Perhitungan Sukses";
                } else if (state === 'error') {
                    statusImage.src = imgError;
                    statusImage.alt = "Error Perhitungan";
                } else if (state === 'sqrt') {
                    statusImage.src = imgSqrt;
                    statusImage.alt = "Mode Akar Kuadrat";
                } else {
                    statusImage.src = imgNormal;
                    statusImage.alt = "Status Kalkulator";
                }
            }

            function clearDisplay() {
                display.value = '';
                changeImage('normal');
            }

            function appendToDisplay(value) {
                display.value += value;
            }

            // FUNGSI BARU: MENGHITUNG AKAR KUADRAT
            function calculateSquareRoot() {
                if (display.value === '') {
                    changeImage('error');
                    display.value = 'Kosong!';
                    setTimeout(clearDisplay, 1500);
                    return;
                }

                try {
                    const number = parseFloat(display.value);
                    if (number < 0) {
                         throw new Error("Angka Negatif");
                    }
                    const result = Math.sqrt(number);
                    
                    if (isFinite(result)) {
                        display.value = result.toFixed(5).replace(/\.?0+$/, ''); // Membatasi 5 desimal
                        changeImage('sqrt'); 
                    } else {
                        throw new Error("Hasil tidak valid");
                    }

                } catch (error) {
                    console.error("Error akar kuadrat:", error);
                    display.value = 'Error';
                    changeImage('error'); 
                    setTimeout(clearDisplay, 1500);
                }
            }
            
            // FUNGSI LAMA: MENGHITUNG HASIL
            function calculateResult() {
                if (display.value === '') {
                    changeImage('error');
                    display.value = 'Kosong!';
                    setTimeout(clearDisplay, 1500);
                    return;
                }

                try {
                    let result = eval(display.value.replace(/%/g, '/100*')); 
                    
                    if (isFinite(result)) {
                        display.value = result.toFixed(10).replace(/\.?0+$/, ''); // Batasi desimal untuk hasil
                        changeImage('success');
                    } else {
                        throw new Error("Hasil tidak valid");
                    }

                } catch (error) {
                    console.error("Error kalkulasi:", error);
                    display.value = 'Error';
                    changeImage('error');
                    setTimeout(clearDisplay, 1500);
                }
            }


            // Logika Event Listener Tombol
            buttons.forEach(button => {
                button.addEventListener('click', () => {
                    const value = button.getAttribute('data-value');

                    switch(value) {
                        case 'C':
                            clearDisplay();
                            break;
                        case 'SQRT': // Tombol baru
                            calculateSquareRoot();
                            break;
                        case '=':
                            calculateResult();
                            break;
                        default:
                            if (statusImage.src === imgSuccess || statusImage.src === imgError || statusImage.src === imgSqrt) {
                                clearDisplay();
                            }
                            appendToDisplay(value);
                            break;
                    }
                });
            });

            // Logika Event Listener Keyboard
            document.addEventListener('keydown', (e) => {
                const key = e.key;

                if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
                    if (statusImage.src === imgSuccess || statusImage.src === imgError || statusImage.src === imgSqrt) {
                        clearDisplay();
                    }
                    appendToDisplay(key);
                    e.preventDefault();
                } else if (key === 'Enter' || key === '=') {
                    calculateResult();
                    e.preventDefault();
                } else if (key === 'Backspace') {
                    // Backspace tetap menjadi DEL (hapus karakter terakhir)
                    display.value = display.value.slice(0, -1);
                    e.preventDefault();
                } else if (key === 'Escape' || key.toLowerCase() === 'c') {
                    clearDisplay();
                    e.preventDefault();
                }
            });

        });
