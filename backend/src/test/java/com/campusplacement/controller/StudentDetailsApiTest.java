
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

class StudentDetailsApiTest {

    private StudentRepository repo;
    private StudentController controller;
    private Student student;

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

        student = new Student();
        student.setId(1);
        student.setName("Mahima");
        student.setEmail("mahima@example.com");
        student.setPassword("encoded-password");

        when(repo.findById(1)).thenReturn(Optional.of(student));
    }

    @Test
    void shouldReturnStudentDetailsSuccessfully() {
        ApiResponse response = controller.one(1);

        assertTrue(response.isSuccess());
        assertEquals("OK", response.getMessage());
        assertNotNull(response.getData());
    }

    @Test
    void shouldHidePasswordFromStudentDetailsResponse() {
        ApiResponse response = controller.one(1);

        Student returnedStudent = (Student) response.getData();

        assertNull(returnedStudent.getPassword());
        assertEquals("Mahima", returnedStudent.getName());
    }

    @Test
    void shouldThrowExceptionWhenStudentDoesNotExist() {
        when(repo.findById(99)).thenReturn(Optional.empty());

        IllegalArgumentException exception = assertThrows(
                IllegalArgumentException.class,
                () -> controller.one(99)
        );

        assertEquals("Student not found", exception.getMessage());
    }

    @Test
    void shouldNotSaveStudentWhenFetchingDetails() {
        controller.one(1);

        verify(repo, never()).save(any(Student.class));
    }
}
