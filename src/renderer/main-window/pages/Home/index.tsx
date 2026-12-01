import { Box, Stack, Divider } from '@chakra-ui/react';
import PageContainer from '../../../common/components/PageContainer';
import AppManager from '../../components/AppManager/index';
import Panels from '../../components/Panels';
import LogBox from '../../components/LogBox';

const HomePage = () => {
  return (
    <PageContainer>
      <Stack spacing={2}>
        <Box>
          <AppManager />
        </Box>
        <Divider my="4" />
        <Box>
          <Panels />
        </Box>
        <Divider my="4" />
        <Box>
          <LogBox />
        </Box>
      </Stack>
    </PageContainer>
  );
};

export default HomePage;
