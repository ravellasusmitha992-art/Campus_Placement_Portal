document.addEventListener('DOMContentLoaded', () => {
    const login = document.getElementById('loginForm');

    if (login) {
        login.addEventListener('submit', async (e) => {
            e.preventDefault();

            try {
                const role = document.getElementById('role').value;
                const email = document.getElementById('email').value.trim();
                const password = document.getElementById('password').value;

                const r = await api('/auth/login', {
                    method: 'POST',
                    body: { email, password, role }
                });

                saveSession(r.data);
                location.href = role === 'admin'
                    ? 'admin-dashboard.html'
                    : 'student-dashboard.html';
            } catch (err) {
                toast(err.message);
            }
        });
    }

    const reg = document.getElementById('registerForm');

    if (reg) {
        reg.addEventListener('submit', async (e) => {
            e.preventDefault();

            const data = Object.fromEntries(new FormData(reg).entries());

            const requiredFields = [
                'rollNumber', 'name', 'email', 'phone',
                'password', 'department', 'course'
            ];

            for (const field of requiredFields) {
                if (!data[field] || !data[field].trim()) {
                    toast(`${field} is required`);
                    return;
                }
                data[field] = data[field].trim();
            }

            if (!/^\+?[0-9]{10,15}$/.test(data.phone)) {
                toast('Enter a valid phone number (10-15 digits)');
                return;
            }

            if (data.password !== data.confirmPassword) {
                toast('Password and confirm password do not match');
                return;
            }

            const graduationYear = Number(data.graduationYear);
            const tenthPercentage = Number(data.tenthPercentage);
            const twelfthPercentage = Number(data.twelfthPercentage);
            const cgpa = Number(data.cgpa);
            const backlogs = Number(data.backlogs || 0);

            if (!Number.isInteger(graduationYear) || graduationYear < 2000 || graduationYear > 2100) {
                toast('Enter a valid graduation year');
                return;
            }

            if (!Number.isFinite(tenthPercentage) || tenthPercentage < 0 || tenthPercentage > 100) {
                toast('10th percentage must be between 0 and 100');
                return;
            }

            if (!Number.isFinite(twelfthPercentage) || twelfthPercentage < 0 || twelfthPercentage > 100) {
                toast('12th percentage must be between 0 and 100');
                return;
            }

            if (!Number.isFinite(cgpa) || cgpa < 0 || cgpa > 10) {
                toast('CGPA must be between 0 and 10');
                return;
            }

            if (!Number.isInteger(backlogs) || backlogs < 0) {
                toast('Backlogs must be a non-negative whole number');
                return;
            }

            data.graduationYear = graduationYear;
            data.tenthPercentage = tenthPercentage;
            data.twelfthPercentage = twelfthPercentage;
            data.cgpa = cgpa;
            data.backlogs = backlogs;

            try {
                await api('/auth/register', {
                    method: 'POST',
                    body: data
                });

                toast('Registration successful. Redirecting...');
                setTimeout(() => location.href = 'login.html', 900);
            } catch (err) {
                toast(err.message);
            }
        });
    }
});
