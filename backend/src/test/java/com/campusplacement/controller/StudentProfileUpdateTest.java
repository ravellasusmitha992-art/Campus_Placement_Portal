
package com.campusplacement.controller;

import com.campusplacement.dto.ApiResponse;
import com.campusplacement.entity.Student;
import com.campusplacement.repository.*;
import com.campusplacement.service.PlacementService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class StudentProfileUpdateTest {

    private StudentRepository repo;
    private StudentController controller;
    private Student existingStudent;

    @BeforeEach
    void setUp() {
        repo = mock(StudentRepository.class);

        controller = new StudentController(
                repo,
                mock(PlacementService.class),
                mock(ApplicationRepository.class),
                mock(InterviewRepository.class),
                mock(PlacementResultRepository.class),
                mock(NotificationRepository.class)
        );

        existingStudent = new Student();
        existingStudent.setId(1);
        existingStudent.setName("Old Name");
        existingStudent.setPassword("encoded-password");
        existingStudent.setResume("existing_resume.pdf");

        when(repo.findById(1)).thenReturn(Optional.of(existingStudent));
    }

    @Test
    void shouldUpdateStudentProfileSuccessfully() {
        Student input = new Student();
        input.setName("New Name");
        input.setEmail("student@example.com");

        when(repo.save(any(Student.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        ApiResponse response = controller.update(1, input);

        assertTrue(response.isSuccess());
        assertEquals("New Name", input.getName());
        assertEquals(Integer.valueOf(1), input.getId());
        assertNull(input.getPassword());
        verify(repo).save(input);
    }

    @Test
    void shouldPreserveExistingPassword() {
        Student input = new Student();
        input.setName("Updated Name");
        input.setPassword("new-password");

        when(repo.save(any(Student.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        controller.update(1, input);

        assertNull(input.getPassword());
        assertEquals("encoded-password", existingStudent.getPassword());
    }

    @Test
    void shouldPreserveExistingResumeWhenInputResumeIsNull() {
        Student input = new Student();
        input.setName("Updated Name");

        when(repo.save(any(Student.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        controller.update(1, input);

        assertEquals("existing_resume.pdf", input.getResume());
    }

    @Test
    void shouldThrowExceptionWhenStudentDoesNotExist() {
        when(repo.findById(99)).thenReturn(Optional.empty());

        Student input = new Student();

        IllegalArgumentException exception = assertThrows(
                IllegalArgumentException.class,
                () -> controller.update(99, input)
        );

        assertEquals("Student not found", exception.getMessage());
        verify(repo, never()).save(any(Student.class));
    }
}
