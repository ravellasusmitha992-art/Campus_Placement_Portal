
package com.campusplacement.service;

import com.campusplacement.dto.LoginRequest;
import com.campusplacement.entity.Student;
import com.campusplacement.repository.AdminRepository;
import com.campusplacement.repository.StudentRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class AuthServiceTest {

    private StudentRepository students;
    private AdminRepository admins;
    private PasswordEncoder encoder;
    private AuthService authService;

    @BeforeEach
    void setUp() {
        students = mock(StudentRepository.class);
        admins = mock(AdminRepository.class);
        encoder = mock(PasswordEncoder.class);
        authService = new AuthService(admins, students, encoder);
    }

    @Test
    void shouldRejectLoginWhenRequestIsNull() {
        IllegalArgumentException exception = assertThrows(
                IllegalArgumentException.class,
                () -> authService.login(null)
        );

        assertEquals("Email, password and role are required",
                exception.getMessage());
    }

    @Test
    void shouldRejectLoginForInvalidRole() {
        LoginRequest request = new LoginRequest();
        request.setEmail("student@example.com");
        request.setPassword("password123");
        request.setRole("manager");

        assertThrows(IllegalArgumentException.class,
                () -> authService.login(request));

        verifyNoInteractions(students, admins);
    }

    @Test
    void shouldLoginStudentWithValidCredentials() {
        LoginRequest request = new LoginRequest();
        request.setEmail(" STUDENT@example.com ");
        request.setPassword("password123");
        request.setRole("student");

        Student student = new Student();
        student.setEmail("student@example.com");
        student.setPassword("encoded-password");

        when(students.findByEmail("student@example.com"))
                .thenReturn(Optional.of(student));
        when(encoder.matches("password123", "encoded-password"))
                .thenReturn(true);

        Object result = authService.login(request);

        assertSame(student, result);
        verify(students).findByEmail("student@example.com");
    }

    @Test
    void shouldRejectStudentLoginWithWrongPassword() {
        LoginRequest request = new LoginRequest();
        request.setEmail("student@example.com");
        request.setPassword("wrong-password");
        request.setRole("student");

        Student student = new Student();
        student.setPassword("encoded-password");

        when(students.findByEmail("student@example.com"))
                .thenReturn(Optional.of(student));
        when(encoder.matches("wrong-password", "encoded-password"))
                .thenReturn(false);

        assertThrows(IllegalArgumentException.class,
                () -> authService.login(request));
    }

    @Test
    void shouldRejectRegistrationWhenPasswordsDoNotMatch() {
        Student student = new Student();
        student.setEmail("student@example.com");
        student.setPassword("password123");
        student.setConfirmPassword("different-password");

        IllegalArgumentException exception = assertThrows(
                IllegalArgumentException.class,
                () -> authService.register(student)
        );

        assertEquals("Password and confirm password do not match",
                exception.getMessage());
        verifyNoInteractions(students);
    }

    @Test
    void shouldRejectRegistrationWhenEmailAlreadyExists() {
        Student student = new Student();
        student.setEmail(" STUDENT@example.com ");
        student.setPassword("password123");
        student.setConfirmPassword("password123");

        when(students.findByEmail("student@example.com"))
                .thenReturn(Optional.of(new Student()));

        assertThrows(IllegalArgumentException.class,
                () -> authService.register(student));
    }
}
