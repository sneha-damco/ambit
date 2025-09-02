import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LLMOptions, ProgressStepsEnum } from '../utils/constant';
import { AppCreationStateType, UseAppCreationReturnType, webConfig } from '../types/types';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { bindActionCreators } from 'redux';
import { actionCreators } from '../store';
import { convertToLLMComparisionArray } from '../utils/functions';
import { addToast } from '../store/action-creators';

const apiUrl = import.meta.env.REACT_APP_SERVER_URL || 'http://54.215.173.113:3001';

const initialState = {
  isLoading: false,
  progressStep: ProgressStepsEnum?.APP_LIBRARY,
  isEdit: false,
  previewWebConfig: {
    logo: '',
    serverLogoPath: '',
    client_id: 1,
  } as webConfig,
  iframeKey: 0,
  application: {
    id: '',
    template: '',
    description: '',
  },
  appName: '',
  appDesc: '',
  selectedKnowledgeSource: [],
  selectedApplicationLibrary: {},
  applicationLibrary: [],
  appConfig: {},
  llmComparison: {
    instruction: '',
    query: '',
    selectedLLMs: {},
    comparisonData: [],
    selectedLLM: {
      model: '',
      key: '',
      label: '',
    },
    security_key: '',
    temperature: 0,
    top_k: 0,
    top_p: 0,
  },
  deploymentType: {
    deployments: [],
    selectedDeploymentType: '',
    deploymentConfig: {},
  },
  reviewType: {
    selectedPath: '',
    selectedTheme: '',
    selectedHeader: '',
    selectedBodyFont: '',
    pageTitleContent: '',
  },
  theme: 'default',
  font: 'default',
};

const errInitState = {
  appName: false,
  appDesc: false,
};

const useAppCreation = (): UseAppCreationReturnType => {
  const dispatch = useDispatch();

  const { toggleLoadingState, showErrorToast } = bindActionCreators(actionCreators, dispatch);

  const [isLoading, setIsLoading] = useState(false);
  const [state, setState] = useState<AppCreationStateType>(initialState);
  const [errState, setErrState] = useState(errInitState);
  const navigate = useNavigate();

  const getApplicationDetails = async (id: any) => {
    // toggleLoadingState(true);
    try {
      const response = await axios.get(`${apiUrl}get_my_applications_info`, {
        params: { my_application_id: id },
      });
      if (response.status === 200) {
        const {
          _id,
          application_name,
          application_type_id,
          application_description,
          features,
          knowledge_sources,
          llm_secret_key,
          temperature,
          top_k,
          top_p,
          deployment_type_id,
          llm,
        } = response?.data;
        const llmLabel = LLMOptions.find((item) => item.value === llm)?.label || 'LLM';
        setState({
          ...state,
          _id,
          application_type_id,
          isEdit: true,
          appName: application_name,
          appDesc: application_description,
          appConfig: features,

          llmComparison: {
            query: '',
            selectedLLMs: [],
            selectedLLM: {
              key: llm_secret_key,
              model: llm,
              label: llmLabel,
            },
            security_key: llm_secret_key,
            temperature,
            top_k,
            top_p,
          },
          deploymentType: {
            selectedDeploymentTypeId: deployment_type_id,
          },
          selectedApplicationLibrary: {
            features: Object.keys(features),
          },
          selectedKnowledgeSource: knowledge_sources,
        });
        return response.data;
      } else {
        throw response?.data?.message;
      }
    } catch (err: any) {
      throw err;
    }
  };

  const createOrEditApp = async (allowEdit: boolean, app: any) => {
    let updateState;
    if (allowEdit) {
      // const response = await getAppData()
      updateState = {};
    }
    const jsonObject: { [key: string]: boolean } = {};
    if (Array.isArray(app.features)) {
      app.features.forEach((key: string | number) => {
        jsonObject[key] = false;
      });
    }

    setState({
      ...state,
      progressStep: ProgressStepsEnum?.BASIC_DETAILS,
      selectedApplicationLibrary: app,
      isEdit: allowEdit,
      appConfig: jsonObject,
      application: {
        id: app?._id,
        template: app?.application_name,
        description: app?.description,
      },
    });
  };

  const handleCancelOperation = () => {
    setState({ ...initialState, selectedKnowledgeSource: [] });
    setErrState(errInitState);
    navigate('/llm-configure');
  };

  const handleResetState = () => {
    setState({ ...initialState, selectedKnowledgeSource: [] });
    setErrState(errInitState);
  };

  const handleProgressIncrement = () => {
    const currentStep = state?.progressStep;
    if (currentStep === 2) {
      handleCreatePartialApplication();
    } else {
      setState({ ...state, progressStep: (currentStep ?? 0) + 1 });
    }
  };

  const handleProgressDecrement = () => {
    setState({ ...state, progressStep: (state?.progressStep ?? 0) - 1 });
  };

  const handleAppChange = (e: any) => {
    const param = e.target.name;
    let value = e.target.value;

    value = value?.length === 1 ? value.trim() : value;

    setErrState({ ...errState, [param]: value?.length === 0 });

    setState({ ...state, [param]: value });
  };

  const setSelectedLLMs = (llms: any) => {
    setState({
      ...state,
      llmComparison: {
        ...state?.llmComparison,
        selectedLLMs: llms,
      },
    });
  };

  const applicationLibrary = async () => {
    try {
      toggleLoadingState(false);
      const response = await axios.get(`${apiUrl}get_applications`);
      if (response.status === 200) {
        setState({
          ...state,
          applicationLibrary: response.data,
        });

        toggleLoadingState(true);
      }
    } catch (error: any) {
      dispatch(showErrorToast(error?.message));
    }
  };

  const updateMyApplicationDetails = async () => {
    const _state = structuredClone(state);

    try {
      toggleLoadingState(false);
      const response = await axios.post(`${apiUrl}update_my_application_info`, {
        _id: _state?._id,
        application_type_id: _state?.application_type_id,
        application_name: _state.appName,
        application_description: _state.appDesc,
        knowledge_sources: _state?.selectedKnowledgeSource,
        features: _state.appConfig,
        llm_secret_key: _state?.llmComparison?.selectedLLM?.key,
        llm: _state?.llmComparison?.selectedLLM?.model,
        temperature: _state?.llmComparison?.temperature,
        top_k: _state?.llmComparison?.top_k,
        top_p: _state?.llmComparison?.top_p,
        deployment_type_id: _state?.deploymentType?.selectedDeploymentTypeId,
      });

      if (response.status === 200) {
        navigate('/my-app');
      }
    } catch (error: any) {
      dispatch(showErrorToast(error?.message));
    } finally {
      toggleLoadingState(true);
    }
  };

  const handleCreatePartialApplication = async () => {
    toggleLoadingState(true);

    try {
      toggleLoadingState(false);
      const payload = {
        application_name: state?.appName,
        _id: state.previewWebConfig?.fold_id || '',
        llm: state?.llmComparison?.selectedLLM?.model,
        llm_secret_key: state?.llmComparison?.selectedLLM?.key,
        temperature: state?.llmComparison?.temperature,
        top_k: state?.llmComparison?.top_k,
        top_p: state?.llmComparison?.top_p,
        knowledge_sources: state?.selectedKnowledgeSource,
      };
      const { data } = await axios.post(`${apiUrl}create_partial_application`, payload);
      setState((prev) => ({
        ...state,
        progressStep: (prev?.progressStep ?? 0) + 1,
        previewWebConfig: {
          ...state.previewWebConfig,
          fold_id: data?._id,
        },
      }));
    } catch (error: any) {
      dispatch(showErrorToast(error?.message));
    } finally {
      toggleLoadingState(true);
    }
  };

  const postApplication = async () => {
    toggleLoadingState(true);
    const _state = structuredClone(state);

    type LLM = { model?: string; key?: string; label?: string };

    // Fallbacks if undefined
    const selectedLLMs: Record<string, LLM> = _state?.llmComparison?.selectedLLMs || {};
    const getAllComparedModel = _state?.llmComparison?.selectedLLM || {};
    const getSelectedModel = getAllComparedModel?.model || [];

    if (!selectedLLMs || Object.keys(selectedLLMs).length === 0) {
      const msg = 'No LLM found';
      dispatch(
        addToast({
          severity: 'error',
          msg,
        })
      );
      return [];
    }

    // Build llms with default flag
    const llms = Object.keys(selectedLLMs).map((llmKey) => {
      const { model, key, label } = selectedLLMs[llmKey];
      return {
        model,
        key,
        label,
        default: getSelectedModel === model ? true : false,
      };
    });

    // Final payload
    const payload = {
      llms,
      temperature: _state?.llmComparison?.temperature || 0,
      top_k: _state?.llmComparison?.top_k || 0,
      top_p: _state?.llmComparison?.top_p || 0,
      query: _state?.llmComparison?.query || '',
      instruction: _state?.llmComparison?.instruction || '',
    };

    try {
      toggleLoadingState(false);
      await axios.post(`${apiUrl}/configured_llms`, payload);
      // navigate("/my-app");
      const msg = 'LLM Configured Successfully';
      dispatch(
        addToast({
          severity: 'success',
          msg,
        })
      );
      // dispatch(showSuccessToast("Application Created Successfully"));
    } catch (error: any) {
      dispatch(showErrorToast(error?.message));
    } finally {
      toggleLoadingState(true);
    }
  };

  const previewWebAPICall = async (selectedFile: any) => {
    if (selectedFile) {
      const formData = new FormData();
      formData.append('file', selectedFile);
      formData.append('client_id', state.previewWebConfig?.client_id + '');
      formData.append('application_name', state.appName + '');
      formData.append('_id', state.previewWebConfig?.fold_id + '');

      try {
        setIsLoading(true);
        // Make a POST request to your API endpoint
        const response = await axios.post(`${apiUrl}update_file`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });

        const reload = state.iframeKey + 1;
        const fileName = selectedFile.name;
        const resposeData = response?.data;

        setState({
          ...state,
          iframeKey: reload,
          previewWebConfig: {
            ...state.previewWebConfig,
            serverLogoPath: resposeData?.file_path,
            logo: fileName,
          },
        });
      } catch (error: any) {
        dispatch(showErrorToast(error?.message));
      } finally {
        setIsLoading(false);
      }
    }
  };

  const toggleLLMSelection = (id: string) => {
    const _llmList = state?.llmComparison?.comparisonData;
    if (_llmList?.length) {
      const _selectedLLM = _llmList?.find((llm) => {
        return llm?.id === id;
      });
      const selectedLLMOption = LLMOptions.find((llm) => llm.value === _selectedLLM?.id);
      setState({
        ...state,
        llmComparison: {
          ...state?.llmComparison,
          selectedLLM: {
            model: _selectedLLM?.id,
            key: _selectedLLM?.key,
            label: selectedLLMOption?.label,
          },
        },
      });
    }
  };

  const compareLLM = async (payload: any) => {
    const Token = localStorage.getItem('token');
    const _state = structuredClone(state);
    const { selectedLLMs } = payload;
    const llms = Object.keys(selectedLLMs)?.map((llm) => {
      return {
        ...selectedLLMs[llm],
      };
    });

    const instructions = _state?.llmComparison?.instruction;

    const request = {
      llms,
      temperature: _state?.llmComparison?.temperature || 0,
      top_k: _state?.llmComparison?.top_k || 0,
      top_p: _state?.llmComparison?.top_p || 0,
      query: _state?.llmComparison?.query,
      instructions: instructions || '',
      client_id: _state?.selectedKnowledgeSource?.[0] ?? '',
    };
    try {
      setIsLoading(true);
      const response = await axios.post(
        `${apiUrl}/compare_llm`,
        request, // your actual request body here
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${Token}`, // replace with actual token
          },
        }
      );

      if (response.status === 200) {
        const _comparisonData = convertToLLMComparisionArray(response?.data, llms);

        setState({
          ...state,
          llmComparison: {
            ...state?.llmComparison,
            comparisonData: _comparisonData,
            selectedLLM: {
              model: '',
              key: '',
            },
          },
        });
      } else {
        dispatch(showErrorToast(response?.data?.message));
      }
    } catch (error: any) {
      const msg = error?.response?.data?.message ?? error?.response?.data?.error ?? 'Unable to connect with LLM';
      dispatch(showErrorToast(msg));
    } finally {
      setIsLoading(false);
    }
  };

  const toggleDeploymentSelection = (_id: string) => {
    let selectedDeployment = state?.deploymentType?.deployments?.find((dep) => dep?.deployment_type === _id);

    setState({
      ...state,
      deploymentType: {
        ...state?.deploymentType,
        selectedDeploymentType: selectedDeployment?.deployment_type,
        selectedDeploymentTypeId: selectedDeployment?._id,
      },
    });
  };

  const handleGetDeploymentTypes = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(`${apiUrl}get_deployment_types`);
      setState((prev) => ({
        ...prev,
        deploymentType: { ...prev.deploymentType, deployments: response.data },
      }));
    } catch (error: any) {
      dispatch(showErrorToast(error?.message));
    } finally {
      setIsLoading(false);
    }
  };

  const handleParamChange = (e: any) => {
    const param = e.target.name;
    let value = e.target.value;
    if (ProgressStepsEnum?.COMPARE_LLM === (state?.progressStep ?? 0)) {
      setState({
        ...state,
        llmComparison: {
          ...state?.llmComparison,
          [param]: value,
        },
      });
    }
  };

  const handleChangeTheme = (value: string) => {
    setState((prev) => ({ ...prev, theme: value }));
  };

  const handleChangeFont = (value: string) => {
    setState((prev) => ({ ...prev, font: value }));
  };

  return {
    state,
    isLoading,
    setState,
    errState,
    setSelectedLLMs,
    applicationLibrary,
    previewWebAPICall,
    postApplication,
    getApplicationDetails,
    createOrEditApp,
    handleCancelOperation,
    handleProgressIncrement,
    handleProgressDecrement,
    handleAppChange,
    compareLLM,
    toggleLLMSelection,
    toggleDeploymentSelection,
    handleParamChange,
    handleGetDeploymentTypes,
    updateMyApplicationDetails,
    handleResetState,
    handleChangeTheme,
    handleChangeFont,
  };
};

export default useAppCreation;
