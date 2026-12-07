
package com.campusplacement.controller;

import com.campusplacement.dto.ApiResponse;
import com.campusplacement.entity.Notification;
import com.campusplacement.repository.*;
import com.campusplacement.service.PlacementService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class NotificationApiTest {

    private NotificationRepository notificationRepository;
    private StudentController controller;
    private Notification notification;

    @BeforeEach
    void setUp() {
        notificationRepository = mock(NotificationRepository.class);

        controller = new StudentController(
                mock(StudentRepository.class),
                mock(PlacementService.class),
                mock(ApplicationRepository.class),
                mock(InterviewRepository.class),
                mock(PlacementResultRepository.class),
                notificationRepository
        );

        notification = new Notification();
        notification.setId(10);
        notification.setTitle("Placement Update");
        notification.setMessage("New placement drive available");
        notification.setRead(false);

        when(notificationRepository.findById(10))
                .thenReturn(Optional.of(notification));
    }

    @Test
    void shouldMarkNotificationAsRead() {
        when(notificationRepository.save(any(Notification.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        ApiResponse response = controller.read(1, 10);

        assertTrue(response.isSuccess());
        assertEquals("Marked as read", response.getMessage());
        assertTrue(notification.getRead());
    }

    @Test
    void shouldSaveUpdatedNotification() {
        when(notificationRepository.save(any(Notification.class)))
                .thenReturn(notification);

        controller.read(1, 10);

        verify(notificationRepository).save(notification);
    }

    @Test
    void shouldThrowExceptionWhenNotificationDoesNotExist() {
        when(notificationRepository.findById(99))
                .thenReturn(Optional.empty());

        IllegalArgumentException exception = assertThrows(
                IllegalArgumentException.class,
                () -> controller.read(1, 99)
        );

        assertEquals("Notification not found", exception.getMessage());
        verify(notificationRepository, never()).save(any(Notification.class));
    }

    @Test
    void shouldRetrieveStudentNotifications() {
        List<Notification> notifications =
                Arrays.asList(notification);

        when(notificationRepository
                .findByStudentIdOrStudentIsNullOrderByCreatedDateDesc(1))
                .thenReturn(notifications);

        List<?> result = controller.notifications(1);

        assertEquals(1, result.size());
        assertSame(notification, result.get(0));

        verify(notificationRepository)
                .findByStudentIdOrStudentIsNullOrderByCreatedDateDesc(1);
    }
}
