package com.ridenova.service;

import com.ridenova.dto.UserProfileDTO;
import com.ridenova.entity.User;

public interface UserService {
    UserProfileDTO getUserById(Long id);
    UserProfileDTO updateProfile(Long id, UserProfileDTO dto);
    User getUserByEmail(String email);
    UserProfileDTO getUserProfileByEmail(String email);
}
