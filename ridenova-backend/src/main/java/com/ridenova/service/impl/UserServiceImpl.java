package com.ridenova.service.impl;

import com.ridenova.dto.UserProfileDTO;
import com.ridenova.entity.User;
import com.ridenova.exception.ResourceNotFoundException;
import com.ridenova.repository.UserRepository;
import com.ridenova.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    @Override
    public UserProfileDTO getUserById(Long id) {
        User user = userRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
        return toDTO(user);
    }

    @Override
    public UserProfileDTO updateProfile(Long id, UserProfileDTO dto) {
        User user = userRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
        user.setName(dto.getName());
        user.setPhone(dto.getPhone());
        user = userRepository.save(user);
        return toDTO(user);
    }

    @Override
    public User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
            .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));
    }

    @Override
    public UserProfileDTO getUserProfileByEmail(String email) {
        User user = getUserByEmail(email);
        return toDTO(user);
    }

    private UserProfileDTO toDTO(User user) {
        return UserProfileDTO.builder()
            .id(user.getId())
            .name(user.getName())
            .email(user.getEmail())
            .phone(user.getPhone())
            .role(user.getRole().name())
            .createdAt(user.getCreatedAt())
            .build();
    }
}
