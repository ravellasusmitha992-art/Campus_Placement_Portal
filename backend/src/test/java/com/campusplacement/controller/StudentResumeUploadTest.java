
package com.campusplacement.controller;

import com.campusplacement.entity.Student;
import com.campusplacement.repository.ApplicationRepository;
import com.campusplacement.repository.InterviewRepository;
import com.campusplacement.repository.NotificationRepository;
import com.campusplacement.repository.PlacementResultRepository;
import com.campusplacement.repository.StudentRepository;
import com.campusplacement.service.PlacementService;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.mock.web.MockMultipartFile;

import java.io.File;
import java.nio.charset.StandardCharsets;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class StudentResumeUploadTest {

    private StudentRepository studentRepository;
    private Student student;
    private StudentController controller;

    @BeforeEach
    void setUp() {
        studentRepository = mock(StudentRepository.class);

        controller = new StudentController(
                studentRepository,
                mock(PlacementService.class),
                mock(ApplicationRepository.class),
                mock(InterviewRepository.class),
                mock(PlacementResultRepository.class),
                mock(NotificationRepository.class)
        );

        student = new Student();
        when(studentRepository.findById(1)).thenReturn(Optional.of(student));
    }

    @AfterEach
    void cleanUp() {
        if (student.getResume() != null) {
            new File("uploads", student.getResume()).delete();
        }
    }

    @Test
    void shouldUploadValidPdfResume() throws Exception {
        MockMultipartFile file = new MockMultipartFile(
                "file",
                "resume.pdf",
                "application/pdf",
                "%PDF-1.7\nSample resume".getBytes(StandardCharsets.UTF_8)
        );

        controller.resume(1, file);

        assertNotNull(student.getResume());
        assertTrue(student.getResume().endsWith(".pdf"));
        verify(studentRepository).save(student);
    }

    @Test
    void shouldRejectNonPdfFile() {
        MockMultipartFile file = new MockMultipartFile(
                "file",
                "resume.txt",
                "text/plain",
                "Sample content".getBytes(StandardCharsets.UTF_8)
        );

        assertThrows(
                IllegalArgumentException.class,
                () -> controller.resume(1, file)
        );

        verify(studentRepository, never()).save(any(Student.class));
    }

    @Test
    void shouldRejectEmptyFile() {
        MockMultipartFile file = new MockMultipartFile(
                "file",
                "resume.pdf",
                "application/pdf",
                new byte[0]
        );

        assertThrows(
                IllegalArgumentException.class,
                () -> controller.resume(1, file)
        );

        verify(studentRepository, never()).save(any(Student.class));
    }

    @Test
    void shouldRejectFileLargerThanFiveMb() {
        MockMultipartFile file = new MockMultipartFile(
                "file",
                "resume.pdf",
                "application/pdf",
                new byte[5 * 1024 * 1024 + 1]
        );

        assertThrows(
                IllegalArgumentException.class,
                () -> controller.resume(1, file)
        );

        verify(studentRepository, never()).save(any(Student.class));
    }
}
